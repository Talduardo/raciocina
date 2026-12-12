"use client";
import { Button } from "@mui/material";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import Chat from "@/components/Chat";
import { PageHead, Panel } from "@/components/ui";
import { myAts } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function Estudo() {
  const { id } = useParams<{ id: string }>(), { db, me } = useStore(), r = useRouter(), a = myAts(db, me!.id).find((x) => x.id === id);
  useEffect(() => { if (!a) r.replace("/aluno/atividades"); }, [a, r]);
  if (!a) return null;
  return (
    <>
      <PageHead title={a.modo === "Estudo orientado" ? "Estudo Orientado" : "Conversa com a IA"} sub={a.titulo} action={<Button component={Link} href={`/aluno/atividades/${a.id}`} variant="outlined">← Atividade</Button>} />
      {a.modo === "Sem IA" ? <Panel>Esta atividade não usa IA.</Panel> : <Chat sk={"at:" + a.id} t={a.t} at={a} first={a.modo === "Estudo orientado" ? `Etapa Diagnóstico: o que você já sabe sobre ${a.obj || a.titulo}?` : `Olá! Pergunte o que quiser sobre ${a.titulo}.`} />}
    </>
  );
}
