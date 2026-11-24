const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatBRL(value: number) {
  return brl.format(value);
}

export function installmentText(price: number, max: number) {
  const n = price >= 60 ? max : Math.max(1, Math.floor(price / 10));
  return `${n}x de ${formatBRL(price / n)} sem juros`;
}
