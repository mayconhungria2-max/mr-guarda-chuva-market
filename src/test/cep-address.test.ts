import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import { deliveryAddressLine, formatCep, lookupCep } from "@/lib/delivery-address";
import { useCepAddress } from "@/hooks/use-cep-address";

const response = { logradouro: "Praça da Sé", bairro: "Sé", localidade: "São Paulo", uf: "SP", complemento: "lado ímpar" };
afterEach(() => vi.unstubAllGlobals());

describe("CEP delivery rules", () => {
  it("accepts only eight digits and formats 00000-000", () => {
    expect(formatCep("a01001-000xyz9")).toBe("01001-000");
    expect(formatCep("01001")).toBe("01001");
    expect(formatCep("010010")).toBe("01001-0");
  });

  it("queries ViaCEP only after all eight numbers and fills the four editable fields", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => response });
    vi.stubGlobal("fetch", fetcher);
    const { result, unmount } = renderHook(() => useCepAddress());
    act(() => result.current.changeCep("0100100"));
    expect(fetcher).not.toHaveBeenCalled();
    act(() => result.current.changeCep("01001000"));
    await waitFor(() => expect(result.current.address).toEqual({ endereco: "Praça da Sé", bairro: "Sé", cidade: "São Paulo", uf: "SP" }));
    expect(fetcher).toHaveBeenCalledWith("https://viacep.com.br/ws/01001000/json/", { signal: expect.any(AbortSignal) });
    act(() => result.current.changeAddress("endereco", "Rua corrigida"));
    expect(result.current.address.endereco).toBe("Rua corrigida");
    expect(result.current.address).not.toHaveProperty("numero");
    expect(result.current.address).not.toHaveProperty("complemento");
    unmount();
  });

  it("recognizes a CEP not found without deleting manually entered values", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ erro: true }) }));
    const { result, unmount } = renderHook(() => useCepAddress());
    act(() => { result.current.changeAddress("endereco", "Rua manual"); result.current.changeCep("00000000"); });
    await waitFor(() => expect(result.current.status).toBe("not-found"));
    expect(result.current.address.endereco).toBe("Rua manual");
    unmount();
  });

  it("allows manual entry after a network error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { result, unmount } = renderHook(() => useCepAddress());
    act(() => result.current.changeCep("01001000"));
    await waitFor(() => expect(result.current.status).toBe("error"));
    act(() => result.current.changeAddress("cidade", "São Paulo"));
    expect(result.current.address.cidade).toBe("São Paulo");
    unmount();
  });

  it("ignores a stale lookup after the CEP changes", async () => {
    let complete: ((value: unknown) => void) | undefined;
    vi.stubGlobal("fetch", vi.fn().mockImplementation(() => new Promise((resolve) => { complete = resolve; })));
    const { result, unmount } = renderHook(() => useCepAddress());
    act(() => result.current.changeCep("01001000"));
    expect(result.current.status).toBe("loading");
    act(() => result.current.changeCep("01001"));
    await act(async () => { complete?.({ ok: true, json: async () => response }); });
    expect(result.current.status).toBe("idle");
    expect(result.current.address.endereco).toBe("");
    unmount();
  });

  it("rejects failed HTTP responses instead of filling invalid addresses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(lookupCep("01001000", new AbortController().signal)).rejects.toThrow();
  });

  it("keeps the later eight-digit CEP when requests complete out of order", async () => {
    const requests: Array<(value: unknown) => void> = [];
    vi.stubGlobal("fetch", vi.fn().mockImplementation(() => new Promise((resolve) => requests.push(resolve))));
    const { result, unmount } = renderHook(() => useCepAddress());
    act(() => result.current.changeCep("01001000"));
    act(() => result.current.changeCep("20040002"));
    await act(async () => requests[1]?.({ ok: true, json: async () => ({ logradouro: "Rua da Assembleia", bairro: "Centro", localidade: "Rio de Janeiro", uf: "RJ" }) }));
    await act(async () => requests[0]?.({ ok: true, json: async () => response }));
    expect(result.current.cep).toBe("20040-002");
    expect(result.current.address).toEqual({ endereco: "Rua da Assembleia", bairro: "Centro", cidade: "Rio de Janeiro", uf: "RJ" });
    unmount();
  });

  it("does not overwrite fields edited manually while a lookup is loading", async () => {
    let complete: ((value: unknown) => void) | undefined;
    vi.stubGlobal("fetch", vi.fn().mockImplementation(() => new Promise((resolve) => { complete = resolve; })));
    const { result, unmount } = renderHook(() => useCepAddress());
    act(() => result.current.changeCep("01001000"));
    act(() => result.current.changeAddress("endereco", "Praça da Sé corrigida"));
    await act(async () => complete?.({ ok: true, json: async () => response }));
    expect(result.current.address.endereco).toBe("Praça da Sé corrigida");
    expect(result.current.address.bairro).toBe("Sé");
    unmount();
  });

  it("rejects incomplete CEPs without calling ViaCEP", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    await expect(lookupCep("01001", new AbortController().signal)).rejects.toThrow("Invalid CEP");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("falls back to manual entry after the ten-second timeout", async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal("fetch", vi.fn().mockImplementation((_url, { signal }: { signal: AbortSignal }) => new Promise((_resolve, reject) => {
        signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
      })));
      const { result, unmount } = renderHook(() => useCepAddress());
      act(() => result.current.changeCep("01001000"));
      await act(async () => vi.advanceTimersByTimeAsync(10000));
      expect(result.current.status).toBe("error");
      act(() => result.current.changeAddress("endereco", "Rua manual"));
      expect(result.current.address.endereco).toBe("Rua manual");
      unmount();
    } finally { vi.useRealTimers(); }
  });

  it("includes edited address, manual number and complement in the order", () => {
    expect(deliveryAddressLine({ cep: "01001-000", endereco: "Praça da Sé corrigida", numero: "123", complemento: "Apto 4", bairro: "Sé", cidade: "São Paulo", uf: "SP" }))
      .toBe("Endereço: Praça da Sé corrigida, 123 - Apto 4, Sé, São Paulo/SP — CEP 01001000");
  });
});