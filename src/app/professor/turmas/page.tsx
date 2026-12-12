"use client";
import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { Cols, PageHead, Panel, Prog, Status } from "@/components/ui";
import { alunos, ativs, avg } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function Turmas() {
  const { db, me } = useStore(), ms = db.turmas.filter((t) => t.prof === me!.id);
  return (
    <>
      <PageHead title="Minhas Turmas" sub="Gerencie suas turmas e acompanhe o progresso." action={<Button component={Link} href="/professor/turmas/nova" variant="contained" color="secondary">+ Criar Turma</Button>} />
      {ms.length ? <Cols c={{ xs: "1fr", sm: "repeat(2,1fr)", lg: "repeat(3,1fr)" }}>{ms.map((t) => (
        <Panel key={t.id}><Typography variant="h6">{t.nome}</Typography><Stack direction="row" gap={1} alignItems="center" flexWrap="wrap" mb={2}><Typography variant="body2" color="text.secondary">{alunos(db, t.id).length} alunos · {ativs(db, t.id).length} atividades · Código {t.cod}</Typography><Status s={t.status} /></Stack><Prog label="Progresso" value={avg(db, t.id)} /><Button component={Link} href={`/professor/turmas/${t.id}`} variant="outlined">Acessar</Button></Panel>
      ))}</Cols> : <Panel><Typography>Você ainda não tem turmas.</Typography></Panel>}
    </>
  );
}
