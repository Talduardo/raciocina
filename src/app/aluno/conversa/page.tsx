"use client";
import { Button, Stack } from "@mui/material";
import Link from "next/link";
import Chat from "@/components/Chat";
import { PageHead, Panel } from "@/components/ui";
import { myTurmas, oriHref } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function Conversa() {
  const { db, me } = useStore(), t = myTurmas(db, me!.id)[0];
  return (
    <>
      <PageHead title="Conversa Livre" sub={t?.nome} action={<Stack direction="row" gap={1} flexWrap="wrap"><Button component={Link} href="/aluno" variant="outlined">Consultar materiais</Button><Button component={Link} href={oriHref(db, me!.id)} variant="outlined">Transformar em estudo orientado</Button></Stack>} />
      {t ? <Chat sk={"chat:" + t.id} t={t.id} first={`Olá! Pergunte sobre os materiais de ${t.nome}.`} /> : <Panel>Entre em uma turma para conversar.</Panel>}
    </>
  );
}
