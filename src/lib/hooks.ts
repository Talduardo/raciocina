"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "./store";
/** Turma da URL, apenas se pertencer ao professor logado. */
export function useTurma() {
  const { id } = useParams<{ id: string }>(), { db, me, ready } = useStore(), r = useRouter();
  const t = db.turmas.find((x) => x.id === id && x.prof === me?.id);
  useEffect(() => { if (ready && me && !t) r.replace("/professor/turmas"); }, [ready, me, t, r]);
  return t;
}
