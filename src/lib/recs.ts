import { alunos, pub, sent } from "./selectors";
import { uid } from "./store";
import type { DB } from "./types";
/** Regra simples do protótipo: atividade publicada com alunos sem entrega gera uma recomendação. */
export function gerarRecs(d: DB, t: string) {
  let n = 0;
  for (const a of pub(d, t)) {
    const al = alunos(d, t), f = al.filter((u) => !sent(d, a.id, u.id)).length;
    if (f && !d.recs.some((r) => r.key === a.id)) {
      d.recs.push({ id: uid(), t, key: a.id, prob: `${f} de ${al.length} aluno(s) ainda não enviaram "${a.titulo}".`, acao: "Envie um lembrete ou publique um material de revisão.", st: "pendente", pri: f / al.length >= 0.5 ? "Prioritária" : "Normal", data: new Date().toLocaleDateString("pt-BR") });
      n++;
    }
  }
  return n;
}
