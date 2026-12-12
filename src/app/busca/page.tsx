"use client";
import { Typography } from "@mui/material";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Guard from "@/components/Guard";
import Shell from "@/components/Shell";
import { PageHead, Panel } from "@/components/ui";
import { alunos, myTurmas } from "@/lib/selectors";
import { useStore } from "@/lib/store";
function Resultados() {
  const q = (useSearchParams().get("q") ?? "").toLowerCase(), { db, me } = useStore(), P = me!.role === "p", ts = P ? db.turmas.filter((t) => t.prof === me!.id) : myTurmas(db, me!.id), ids = ts.map((t) => t.id), has = (s: string) => s.toLowerCase().includes(q);
  const R: [string, string][] = [
    ...ts.filter((t) => has(t.nome)).map((t) => [`Turma: ${t.nome}`, P ? `/professor/turmas/${t.id}` : "/aluno"] as [string, string]),
    ...db.ativ.filter((a) => ids.includes(a.t) && (P || a.status === "Publicada") && has(a.titulo)).map((a) => [`Atividade: ${a.titulo}`, P ? `/professor/turmas/${a.t}/atividades/${a.id}` : `/aluno/atividades/${a.id}`] as [string, string]),
    ...(P ? ids.flatMap((i) => alunos(db, i)).filter((u) => has(u.nome)).map((u) => [`Aluno: ${u.nome}`, "/professor/turmas"] as [string, string]) : []),
  ];
  return <><PageHead title="Resultados da busca" sub={`"${q}"`} /><Panel>{R.map(([n, l]) => <Typography key={l + n} mb={1}><Link href={l}>{n}</Link></Typography>)}{!R.length && "Nada encontrado."}</Panel></>;
}
export default function Busca() { return <Guard><Shell><Suspense><Resultados /></Suspense></Shell></Guard>; }
