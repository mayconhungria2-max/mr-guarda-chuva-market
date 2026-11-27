import { useEffect, useRef, useState } from "react";
import { formatCep, lookupCep, type DeliveryAddress } from "@/lib/delivery-address";

export function useCepAddress() {
  const [cep, setCep] = useState("");
  const [address, setAddress] = useState<DeliveryAddress>({ endereco: "", bairro: "", cidade: "", uf: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "not-found" | "error">("idle");
  const currentCep = useRef("");
  const editedFields = useRef(new Set<keyof DeliveryAddress>());
  const autoFilled = useRef(false);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    if (cep.replace(/\D/g, "").length !== 8) {
      setStatus("idle");
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    let active = true;
    setStatus("loading");
    const timeout = setTimeout(() => controller.abort(), 10000);
    lookupCep(cep, controller.signal)
      .then((result) => {
        if (!active || currentCep.current !== cep || controller.signal.aborted) return;
        if (result) {
          autoFilled.current = true;
          setAddress((previous) => ({
            endereco: editedFields.current.has("endereco") ? previous.endereco : result.endereco,
            bairro: editedFields.current.has("bairro") ? previous.bairro : result.bairro,
            cidade: editedFields.current.has("cidade") ? previous.cidade : result.cidade,
            uf: editedFields.current.has("uf") ? previous.uf : result.uf,
          }));
          setStatus("idle");
        } else {
          autoFilled.current = false;
          setAddress((previous) => ({
            endereco: editedFields.current.has("endereco") ? previous.endereco : "",
            bairro: editedFields.current.has("bairro") ? previous.bairro : "",
            cidade: editedFields.current.has("cidade") ? previous.cidade : "",
            uf: editedFields.current.has("uf") ? previous.uf : "",
          }));
          setStatus("not-found");
        }
      })
      .catch(() => {
        if (active && currentCep.current === cep) setStatus("error");
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timeout);
    };
  }, [cep]);

  return {
    cep, address, status,
    changeCep: (value: string) => {
      const formatted = formatCep(value);
      if (formatted !== currentCep.current) {
        if (autoFilled.current) {
          editedFields.current.clear();
          autoFilled.current = false;
        }
        currentCep.current = formatted;
        pending.current?.abort();
        setStatus("idle");
        setCep(formatted);
      }
    },
    changeAddress: (field: keyof DeliveryAddress, value: string) => {
      editedFields.current.add(field);
      setAddress((current) => ({ ...current, [field]: value }));
    },
  };
}