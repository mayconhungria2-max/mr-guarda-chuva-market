import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { PRODUCTS, FEATURE_LABELS, AUDIENCE_LABELS } from "@/lib/catalog";

const Input = z.object({ need: z.string().trim().min(5).max(600) });

export type Recommendation = { slug: string; reason: string };

export const recommendUmbrella = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }): Promise<{ items: Recommendation[]; error?: string }> => {
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const catalog = PRODUCTS.map((p) => ({
      slug: p.slug,
      nome: p.name,
      preco: p.price,
      descricao: `${p.tagline}. ${p.description}`,
      tipos: p.features.map((f) => FEATURE_LABELS[f]),
      publico: p.audience.map((a) => AUDIENCE_LABELS[a]),
      cores: p.colors.filter((c) => c.stock > 0).map((c) => c.name),
    }));
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "Você é o vendedor da loja Mr Guarda Chuva. Recomende de 1 a 3 produtos do catálogo que melhor atendem à necessidade do cliente, usando apenas slugs do catálogo. Explique cada escolha em uma frase curta, calorosa, em português do Brasil.",
        input: `Catálogo (JSON): ${JSON.stringify(catalog)}\n\nNecessidade do cliente: ${data.need}`,
        text: {
          format: {
            type: "json_schema",
            name: "recomendacao",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["items"],
              properties: {
                items: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["slug", "reason"],
                    properties: { slug: { type: "string" }, reason: { type: "string" } },
                  },
                },
              },
            },
          },
        },
      });
      const parsed = JSON.parse(extractText(res) ?? '{"items":[]}') as { items: Recommendation[] };
      const valid = new Set(PRODUCTS.map((p) => p.slug));
      return { items: parsed.items.filter((i) => valid.has(i.slug)).slice(0, 3) };
    } catch (e) {
      console.error(e);
      if (e instanceof GatewayError && e.httpStatus === 429)
        return { items: [], error: "Muita gente pedindo ao mesmo tempo. Tente em instantes." };
      return { items: [], error: "Não consegui recomendar agora. Tente novamente." };
    }
  });

function extractText(res: unknown): string | undefined {
  const out = (res as { output?: Array<{ type: string; content?: Array<{ type: string; text?: string }> }> }).output;
  for (const o of out ?? []) for (const c of o.content ?? []) if (c.type === "output_text" && c.text) return c.text;
  return undefined;
}
