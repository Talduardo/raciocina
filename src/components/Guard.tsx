"use client";
import { useRouter } from "next/navigation";
import { CONSENT_VERSION } from "@/lib/consent";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";
/** Protege rotas por perfil (apenas demonstração: a regra roda no navegador). */
export default function Guard({ role, skipConsent, children }: { role?: Role; skipConsent?: boolean; children: React.ReactNode }) {
  const { me, ready } = useStore(), r = useRouter(), pend = !!me && !skipConsent && me.consent?.v !== CONSENT_VERSION;
  useEffect(() => { if (ready && me && pend && (!role || me.role === role)) r.replace("/consentimento"); else if (ready && (!me || (role && me.role !== role))) r.replace(me ? (me.role === "p" ? "/professor" : "/aluno") : `/login/${role === "a" ? "aluno" : "professor"}`); }, [ready, me, role, r, pend]);
  return ready && me && !pend && (!role || me.role === role) ? <>{children}</> : null;
}
