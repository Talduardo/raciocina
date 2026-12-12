import { NextResponse } from "next/server";
import { systemPrompt, type TutorInput } from "@/lib/ai";

/**
 * PONTO DE INTEGRAÇÃO DA LLM.
 * Ative com NEXT_PUBLIC_AI_MODE=api. Veja o README, seção "Conectar sua LLM".
 * Entrada: TutorInput (src/lib/ai.ts). Saída esperada: { texto: string }.
 */
export async function POST(req: Request) {
  const input = (await req.json()) as TutorInput;
  const system = systemPrompt(input); // use como prompt de sistema
  void system;
  // TODO: chame o provedor com process.env.LLM_API_KEY, enviando `system` e `input.historico`.
  return NextResponse.json({ erro: "Provedor de IA não configurado." }, { status: 501 });
}
