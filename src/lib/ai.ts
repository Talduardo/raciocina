import type { Atividade, Material, Modo, Msg } from "./types";
export const ETAPAS = ["Diagnóstico", "Tentativa", "Orientação", "Justificativa", "Feedback", "Aplicação", "Síntese"];
export type TutorInput = { modo: Modo; etapa: number; atividade?: Atividade; materiais: Material[]; historico: Msg[]; pergunta: string };
/** Contrato do tutor. Qualquer provedor (simulado, API própria, LLM) só precisa implementar reply(). */
export interface Tutor { reply(i: TutorInput): Promise<string> }

/** Prompt de sistema pronto para uso no servidor (src/app/api/tutor/route.ts). */
export function systemPrompt(i: TutorInput) {
  const base = "Você é o tutor do Raciocina. Responda em português, de forma curta e didática, usando APENAS os materiais quando possível; se algo não estiver neles, avise que é uma explicação geral.";
  const guia = i.modo === "Estudo orientado" ? `Modo estudo orientado, etapa ${i.etapa} de 7 (${ETAPAS[Math.min(i.etapa, 7) - 1]}). Faça perguntas e dicas graduais. Nunca entregue a resposta final.` : "Modo conversa livre: responda dúvidas com clareza.";
  return [base, guia, i.atividade ? `Atividade: ${i.atividade.desc}` : "", "Materiais:", ..."Cite a fonte de cada afirmação com [1], [2], conforme o número do material.", ...i.materiais.map((m, k) => `[${k + 1}] ${m.titulo}\n${m.txt}`)].filter(Boolean).join("\n");
}

const simulado: Tutor = {
  async reply({ modo, etapa, atividade: a, materiais: ms, pergunta: q }) {
    await new Promise((r) => setTimeout(r, 500));
    if (modo === "Estudo orientado" && a) {
      const m = ms.find((x) => x.id === a.mref) ?? ms[0], s1 = m ? m.txt.split(/(?<=[.!?])\s/)[0] : "";
      return [`Etapa Tentativa: tente resolver "${a.desc}" com suas próprias palavras.`, m ? `Etapa Orientação: releia "${m.titulo}": ${s1} O que isso muda na sua resposta?` : "Etapa Orientação: revise o enunciado e explique o que ele pede.", "Etapa Justificativa: por que você escolheu esse caminho? Explique cada passo.", "Etapa Feedback: seu raciocínio está se formando. Compare com o material e aponte o que ajustaria.", "Etapa Aplicação: invente um novo exemplo parecido e resolva.", "Etapa Síntese: resuma em uma frase o que você aprendeu.", "Sessão concluída! Você completou as 7 etapas. Volte à atividade para enviar sua resposta."][Math.min(etapa, 7) - 1];
    }
    const w = q.toLowerCase().match(/\p{L}{4,}/gu) ?? [];
    let best: [string, string] | undefined, sc = 0;
    for (const m of ms) for (const s of m.txt.split(/(?<=[.!?])\s+/)) { const k = w.filter((x) => s.toLowerCase().includes(x)).length; if (k > sc) { sc = k; best = [m.titulo, s]; } }
    return best ? `Segundo o material "${best[0]}": ${best[1]}` : "Não encontrei isso nos materiais da turma. (IA em modo simulado: conecte uma LLM para explicações gerais.)";
  },
};
const remoto: Tutor = {
  async reply(i) {
    const r = await fetch("/api/tutor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(i) });
    if (!r.ok) throw new Error("tutor indisponível");
    return (await r.json()).texto as string;
  },
};
export const tutor: Tutor = process.env.NEXT_PUBLIC_AI_MODE === "api" ? remoto : simulado;
