"use client";
import { Button, Typography } from "@mui/material";
import Link from "next/link";
import { Cols, Line, Panel, Stat } from "@/components/ui";
import { alunos, ativs, avg, pts } from "@/lib/selectors";
import { useTurma } from "@/lib/hooks";
import { useStore } from "@/lib/store";
export default function Visao() {
  const t = useTurma(), { db } = useStore();
  if (!t) return null;
  return (
    <>
      <Cols c={{ xs: "1fr", lg: "2fr 1fr" }}>
        <Panel title="Resumo da Turma"><Cols c={{ xs: "1fr", sm: "repeat(3,1fr)" }}><Stat label="Alunos" value={alunos(db, t.id).length} /><Stat label="Progresso médio" value={avg(db, t.id) + "%"} /><Stat label="Atividades" value={ativs(db, t.id).length} /></Cols></Panel>
        <Panel title="Sobre a Turma"><Typography>Disciplina: {t.disc}<br />Período: {t.per}<br />Código: <b>{t.cod}</b></Typography><Button component={Link} href={`/professor/turmas/${t.id}/editar`} variant="outlined" sx={{ mt: 2 }}>Gerenciar turma</Button></Panel>
      </Cols>
      <Panel title="Evolução do Progresso"><Line p={pts(db, t.id)} /></Panel>
    </>
  );
}
