"use client";
import { Box, Button, CircularProgress, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { Cols, PageHead, Panel, Prog } from "@/components/ui";
import { fd, myAts, myTurmas, prog, sent } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function AlunoHome() {
  const { db, me } = useStore(), u = me!.id, ts = myTurmas(db, u), all = myAts(db, u), pend = all.filter((a) => !sent(db, a.id, u)).sort((x, y) => (x.fim > y.fim ? 1 : -1)), pc = all.length ? Math.round(((all.length - pend.length) / all.length) * 100) : 0, ss = db.ses.filter((s) => s.a === u).slice(-2).reverse();
  return (
    <>
      <PageHead title={`Olá, ${me!.nome.split(" ")[0]}!`} sub="Continue evoluindo nos seus estudos." />
      <Cols c={{ xs: "1fr", lg: "2fr 1fr" }}>
        <Stack spacing={2}>
          <Panel title="Minhas Disciplinas">{ts.map((t) => <Prog key={t.id} label={t.nome} value={prog(db, t.id, u)} />)}{!ts.length && <Typography color="text.secondary">Você ainda não está em nenhuma turma.</Typography>}</Panel>
          <Cols c={{ xs: "1fr", sm: "1fr 1fr" }}>
            <Panel title="Próximas Atividades">{pend.slice(0, 3).map((a) => <Box key={a.id} mb={1.5}><Typography fontWeight={600}>{a.titulo}</Typography><Typography variant="body2" color="text.secondary">até {fd(a.fim)}</Typography><Button size="small" component={Link} href={`/aluno/atividades/${a.id}`}>Abrir →</Button></Box>)}{!pend.length && <Typography color="text.secondary">Tudo em dia!</Typography>}</Panel>
            <Panel title="Sessões Recentes">{ss.map((s) => <Box key={s.id} mb={1.5}><Typography fontWeight={600}>{s.k.startsWith("at:") ? "Estudo orientado" : "Conversa livre"}</Typography><Typography variant="body2" color="text.secondary">{new Date(s.d).toLocaleDateString("pt-BR")}</Typography><Button size="small" component={Link} href={s.k.startsWith("at:") ? `/aluno/estudo/${s.k.slice(3)}` : "/aluno/conversa"}>Continuar</Button></Box>)}{!ss.length && <Typography color="text.secondary">Nenhuma sessão ainda.</Typography>}</Panel>
          </Cols>
          <Panel title="Materiais da turma">{db.mat.filter((m) => m.vis === "Publicado" && ts.some((t) => t.id === m.t)).map((m) => <Box key={m.id} mb={1}><Typography fontWeight={600}>{m.titulo}</Typography><Typography variant="body2" color="text.secondary">{m.txt || "Sem texto."}{m.arq && ` (arquivo: ${m.arq})`}</Typography></Box>)}</Panel>
        </Stack>
        <Panel title="Seu progresso"><Box display="grid" sx={{ placeItems: "center", py: 2 }}><Box position="relative" display="inline-flex"><CircularProgress variant="determinate" value={100} size={150} thickness={4} sx={{ color: "#efe8d6" }} /><CircularProgress variant="determinate" value={pc} size={150} thickness={4} color="success" sx={{ position: "absolute", left: 0 }} /><Typography variant="h4" sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{pc}%</Typography></Box></Box></Panel>
      </Cols>
    </>
  );
}
