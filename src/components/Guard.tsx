"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";
/** Protege rotas por perfil (apenas demonstração: a regra roda no navegador). */
export default function Guard({ role, children }: { role?: Role; children: React.ReactNode }) {
  const { me, ready } = useStore(), r = useRouter();
  useEffect(() => { if (ready && (!me || (role && me.role !== role))) r.replace(me ? (me.role === "p" ? "/professor" : "/aluno") : `/login/${role === "a" ? "aluno" : "professor"}`); }, [ready, me, role, r]);
  return ready && me && (!role || me.role === role) ? <>{children}</> : null;
}
