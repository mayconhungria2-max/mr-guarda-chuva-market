export type DeliveryAddress = { endereco: string; bairro: string; cidade: string; uf: string };

export function formatCep(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export async function lookupCep(cep: string, signal: AbortSignal): Promise<DeliveryAddress | null> {
  const digits = cep.replace(/\D/g, "");
  if (!/^\d{8}$/.test(digits)) throw new Error("Invalid CEP");
  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal });
  if (!response.ok) throw new Error("CEP service unavailable");
  const data: unknown = await response.json();
  if (!data || typeof data !== "object") throw new Error("Invalid CEP response");
  if ("erro" in data && (data.erro === true || data.erro === "true")) return null;
  if (!("logradouro" in data) || typeof data.logradouro !== "string" ||
      !("bairro" in data) || typeof data.bairro !== "string" ||
      !("localidade" in data) || typeof data.localidade !== "string" ||
      !("uf" in data) || typeof data.uf !== "string") throw new Error("Invalid CEP response");
  return { endereco: data.logradouro, bairro: data.bairro, cidade: data.localidade, uf: data.uf };
}

export function deliveryAddressLine(data: Record<string, string>) {
  return `Endereço: ${data["endereco"]}, ${data["numero"]}${data["complemento"] ? ` - ${data["complemento"]}` : ""}, ${data["bairro"]}, ${data["cidade"]}/${data["uf"]} — CEP ${(data["cep"] ?? "").replace(/\D/g, "")}`;
}