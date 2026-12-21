export type Role = "p" | "a";
export type Consent = { v: string; em: string; treino: boolean; resp?: string };
export type User = { id: string; nome: string; email: string; senha: string; role: Role; consent?: Consent };
export type Turma = { id: string; prof: string; nome: string; disc: string; desc: string; per: string; nivel: string; cod: string; status: "Ativa" | "Pausada" | "Arquivada" };
export type Material = { id: string; t: string; titulo: string; desc: string; tipo: "Texto" | "Link" | "Arquivo"; assunto: string; vis: "Publicado" | "Rascunho"; txt: string; arq: string };
export type Modo = "Estudo orientado" | "Conversa livre" | "Sem IA";
export type Atividade = { id: string; t: string; titulo: string; tipoResp: string; desc: string; obj: string; mref: string; modo: Modo; ini: string; fim: string; status: "Publicada" | "Rascunho" | "Arquivada" };
export type Entrega = { at: string; a: string; txt: string; ok: boolean };
export type Msg = { r: "a" | "ia"; x: string };
/** k: "at:<atividadeId>" (estudo da atividade) ou "chat:<turmaId>" (conversa livre) */
export type Sessao = { id: string; a: string; k: string; t: string; d: number; msgs: Msg[] };
export type Criterio = { id: string; t: string; nome: string; peso: number };
export type Rec = { id: string; t: string; key: string; prob: string; acao: string; st: "pendente" | "aceita" | "editada" | "adiada" | "rejeitada"; pri: "Prioritária" | "Normal"; data: string };
export type DB = { users: User[]; turmas: Turma[]; en: { t: string; a: string }[]; mat: Material[]; ativ: Atividade[]; ent: Entrega[]; ses: Sessao[]; crit: Criterio[]; recs: Rec[]; evid: { at: boolean; ses: boolean; chat: boolean }; cur: string };
