import type { Atividade, DB, Turma, User } from "./types";
export const alunos = (d: DB, t: string) => d.en.filter((e) => e.t === t).map((e) => d.users.find((u) => u.id === e.a)).filter((u): u is User => !!u);
export const ativs = (d: DB, t: string) => d.ativ.filter((a) => a.t === t);
export const pub = (d: DB, t: string) => ativs(d, t).filter((a) => a.status === "Publicada");
export const sent = (d: DB, at: string, a: string) => d.ent.some((e) => e.at === at && e.a === a && e.ok);
export const prog = (d: DB, t: string, a: string) => { const p = pub(d, t); return p.length ? Math.round((p.filter((x) => sent(d, x.id, a)).length / p.length) * 100) : 0; };
export const avg = (d: DB, t: string) => { const al = alunos(d, t); return al.length ? Math.round(al.reduce((s, u) => s + prog(d, t, u.id), 0) / al.length) : 0; };
export const pts = (d: DB, t: string) => [...pub(d, t)].sort((x, y) => (x.fim > y.fim ? 1 : -1)).map((a) => { const al = alunos(d, t); return al.length ? Math.round((al.filter((u) => sent(d, a.id, u.id)).length / al.length) * 100) : 0; });
export const nEntregas = (d: DB, a: Atividade) => d.ent.filter((e) => e.at === a.id && e.ok).length;
export const engaj = (d: DB, t: string) => {
  const al = alunos(d, t);
  const on = (u: User) => (d.evid.at && d.ent.some((e) => e.a === u.id && e.ok && d.ativ.find((x) => x.id === e.at)?.t === t)) || d.ses.some((s) => s.a === u.id && s.t === t && (s.k.startsWith("at:") ? d.evid.ses : d.evid.chat));
  return al.length ? Math.round((al.filter(on).length / al.length) * 100) : 0;
};
export const myTurmas = (d: DB, u: string) => d.en.filter((e) => e.a === u).map((e) => d.turmas.find((t) => t.id === e.t)).filter(Boolean) as Turma[];
export const myAts = (d: DB, u: string) => myTurmas(d, u).flatMap((t) => pub(d, t.id));
export const oriHref = (d: DB, u: string) => { const a = myAts(d, u).find((x) => x.modo === "Estudo orientado"); return a ? `/aluno/estudo/${a.id}` : "/aluno/atividades"; };
export const fd = (s: string) => (s ? s.split("-").reverse().join("/") : "sem prazo");
