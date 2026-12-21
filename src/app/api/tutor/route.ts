import { NextResponse } from "next/server";
import { systemPrompt, type TutorInput } from "@/lib/ai";

/**
 * Tutor via LLM própria (qualquer servidor compatível com a API OpenAI: Ollama, llama.cpp, vLLM, LM Studio).
 * Ative com NEXT_PUBLIC_AI_MODE=api e defina LLM_BASE_URL e LLM_MODEL (veja README).
 * Privacidade: o corpo da requisição NÃO é registrado em log e nenhum dado de identificação do aluno é enviado.
 * ATENÇÃO: sem login real no servidor, esta rota é pública. Proteja a máquina (README) até ter autenticação.
 */
const limpa = (t: string) => t.replace(/<think>[\s\S]*?<\/think>/g, "").trim();

export async function POST(req: Request) {
  const base = process.env.LLM_BASE_URL, model = process.env.LLM_MODEL, key = process.env.LLM_API_KEY;
  if (!base || !model) return NextResponse.json({ erro: "LLM não configurada." }, { status: 501 });
  let i: TutorInput;
  try { i = (await req.json()) as TutorInput; } catch { return NextResponse.json({ erro: "Requisição inválida." }, { status: 400 }); }
  const hist = (Array.isArray(i.historico) ? i.historico : []).slice(-12).map((m) => ({ role: m.r === "ia" ? "assistant" : "user", content: String(m.x).slice(0, 2000) }));
  if (!hist.length) return NextResponse.json({ erro: "Sem mensagem." }, { status: 400 });
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(`${base.replace(/\/$/, "")}/chat/completions`, {
      method: "POST", signal: ctrl.signal,
      headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}) },
      body: JSON.stringify({ model, stream: false, temperature: 0.3, max_tokens: 500, messages: [{ role: "system", content: systemPrompt(i) }, ...hist] }),
    });
    if (!r.ok) throw new Error("llm");
    const texto = limpa(String((await r.json()).choices?.[0]?.message?.content ?? ""));
    return texto ? NextResponse.json({ texto }) : NextResponse.json({ erro: "Resposta vazia." }, { status: 502 });
  } catch { return NextResponse.json({ erro: "Tutor indisponível no momento." }, { status: 502 }); }
  finally { clearTimeout(timer); }
}
