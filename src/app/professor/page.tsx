"use client";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import { Cols, Line, PageHead, Panel, Stat } from "@/components/ui";
import { alunos, engaj, nEntregas, pts } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function Dashboard() {
  const { db, me } = useStore();
  const ms = db.turmas.filter((t) => t.prof === me!.id), ids = ms.map((t) => t.id), al = new Set(ms.flatMap((t) => alunos(db, t.id).map((u) => u.id))), c = ms.find((t) => t.id === db.cur) ?? ms[0];
  const at = db.ativ.filter((a) => ids.includes(a.t)), r = [...db.recs].reverse().find((x) => x.st === "pendente" && ids.includes(x.t)), e = ms.length ? Math.round(ms.reduce((s, t) => s + engaj(db, t.id), 0) / ms.length) : 0;
  return (
    <>
      <PageHead title={`Olá, ${me!.nome}!`} sub="Aqui está um resumo das suas turmas." />
      <Cols c={{ xs: "repeat(2,1fr)", md: "repeat(4,1fr)" }}>{[["Alunos", al.size], ["Engajamento médio", e + "%"], ["Atividades", at.length], ["Sessões de estudo", db.ses.filter((s) => ids.includes(s.t)).length]].map(([l, v]) => <Stat key={l} label={l as string} value={v} />)}</Cols>
      <Cols c={{ xs: "1fr", lg: "1fr 1fr 1fr" }}>
        <Panel title="Progresso da turma">{c ? <Line p={pts(db, c.id)} /> : <Typography color="text.secondary">Crie uma turma.</Typography>}</Panel>
        <Panel title="Recomendação">{r ? <><Typography mb={2}>{r.prob}</Typography><Button component={Link} href={`/professor/turmas/${r.t}/recomendacoes`} variant="contained" color="secondary">Ver recomendação</Button></> : <><Typography color="text.secondary" mb={2}>Nenhuma pendente.</Typography>{c && <Button component={Link} href={`/professor/turmas/${c.id}/recomendacoes`} variant="outlined">Analisar turma</Button>}</>}</Panel>
        <Panel title="Atividades recentes">{at.slice(-3).reverse().map((a) => <Box key={a.id} mb={1.5}><Link href={`/professor/turmas/${a.t}/atividades/${a.id}`}><Typography fontWeight={600}>{a.titulo}</Typography></Link><Typography variant="body2" color="text.secondary">{nEntregas(db, a)}/{alunos(db, a.t).length} entregas</Typography></Box>)}{!at.length && <Typography color="text.secondary">Sem atividades.</Typography>}</Panel>
      </Cols>
    </>
  );
}
