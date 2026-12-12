import type { DB } from "./types";
export const seed = (): DB => ({
  cur: "t1", evid: { at: true, ses: true, chat: true }, ses: [], recs: [],
  users: [
    { id: "p1", nome: "Prof. Almeida", email: "prof@raciocina.dev", senha: "senha123", role: "p" },
    { id: "a1", nome: "João Silva", email: "joao@raciocina.dev", senha: "senha123", role: "a" },
    { id: "a2", nome: "Maria Souza", email: "maria@raciocina.dev", senha: "senha123", role: "a" },
    { id: "a3", nome: "Pedro Lima", email: "pedro@raciocina.dev", senha: "senha123", role: "a" },
  ],
  turmas: [{ id: "t1", prof: "p1", nome: "Matemática · 2º Ano", disc: "Matemática", desc: "Turma focada em funções", per: "2026.1", nivel: "2º Ano", cod: "MAT2026", status: "Ativa" }],
  en: [{ t: "t1", a: "a1" }, { t: "t1", a: "a2" }, { t: "t1", a: "a3" }],
  mat: [{ id: "m1", t: "t1", titulo: "Introdução às Funções", desc: "Conceitos básicos", tipo: "Texto", assunto: "Funções", vis: "Publicado", arq: "", txt: "Função é uma relação em que cada valor de entrada corresponde a um único valor de saída. Exemplo: f(x) = 2x + 1. Para calcular f(3), substitua x por 3 e obtenha 7." }],
  ativ: [
    { id: "at1", t: "t1", titulo: "Funções: Atividade Prática", tipoResp: "Exercícios", desc: "Dada f(x) = 2x + 1, calcule f(3) e explique seu raciocínio.", obj: "o conceito de função", mref: "m1", modo: "Estudo orientado", ini: "2026-12-01", fim: "2026-12-20", status: "Publicada" },
    { id: "at2", t: "t1", titulo: "Geometria: Exercícios", tipoResp: "Exercícios", desc: "Resolva os exercícios de geometria.", obj: "", mref: "", modo: "Conversa livre", ini: "2026-12-01", fim: "2026-12-18", status: "Publicada" },
    { id: "at3", t: "t1", titulo: "Álgebra: Problemas", tipoResp: "Texto", desc: "Problemas de álgebra.", obj: "", mref: "", modo: "Sem IA", ini: "", fim: "2026-12-15", status: "Rascunho" },
  ],
  ent: [{ at: "at1", a: "a2", txt: "f(3) = 2·3+1 = 7", ok: true }, { at: "at2", a: "a2", txt: "Resolvido.", ok: true }, { at: "at1", a: "a3", txt: "7", ok: true }],
  crit: [{ id: "c1", t: "t1", nome: "Desempenho Geral", peso: 40 }, { id: "c2", t: "t1", nome: "Participação", peso: 30 }, { id: "c3", t: "t1", nome: "Entrega no Prazo", peso: 30 }],
});
