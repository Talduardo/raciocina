"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { seed } from "./seed";
import type { DB, Role, User } from "./types";
const K = "raciocina:v2", SK = "raciocina:sessao";
export const uid = () => Math.random().toString(36).slice(2, 8);
type Ctx = { db: DB; me?: User; ready: boolean; update: (f: (d: DB) => void) => void; login: (email: string, senha: string, role: Role, codigo?: string) => string | null; logout: () => void; reset: () => void };
const C = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(C);

/** Persistência 100% no navegador (localStorage). Troque por API/banco mantendo esta interface. */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<DB>(seed), [sid, setSid] = useState<string>(), [ready, setReady] = useState(false);
  useEffect(() => { try { const s = localStorage.getItem(K); if (s) setDb(JSON.parse(s)); setSid(localStorage.getItem(SK) ?? undefined); } catch {} setReady(true); }, []);
  const update = useCallback((f: (d: DB) => void) => setDb((p) => { const n = structuredClone(p); f(n); try { localStorage.setItem(K, JSON.stringify(n)); } catch {} return n; }), []);
  const login: Ctx["login"] = (email, senha, role, codigo) => {
    const u = db.users.find((x) => x.role === role && x.email === email.trim().toLowerCase() && x.senha === senha);
    if (!u) return "E-mail ou senha inválidos.";
    if (codigo?.trim()) {
      const t = db.turmas.find((x) => x.cod === codigo.trim().toUpperCase());
      if (!t) return "Código de turma inválido.";
      if (!db.en.some((e) => e.t === t.id && e.a === u.id)) update((d) => { d.en.push({ t: t.id, a: u.id }); });
    }
    localStorage.setItem(SK, u.id); setSid(u.id); return null;
  };
  const logout = () => { localStorage.removeItem(SK); setSid(undefined); };
  const reset = () => { const s = seed(); localStorage.setItem(K, JSON.stringify(s)); setDb(s); logout(); };
  const me = useMemo(() => db.users.find((u) => u.id === sid), [db.users, sid]);
  return <C.Provider value={{ db, me, ready, update, login, logout, reset }}>{children}</C.Provider>;
}
