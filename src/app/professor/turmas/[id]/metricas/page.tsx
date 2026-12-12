"use client";
import { Box, Button, Checkbox, FormControlLabel, Stack, TextField, Typography } from "@mui/material";
import { Cols, Line, Panel, Prog } from "@/components/ui";
import RecActions from "@/components/RecActions";
import { alunos, engaj, pts, pub, sent } from "@/lib/selectors";
import { gerarRecs } from "@/lib/recs";
import { useTurma } from "@/lib/hooks";
import { uid, useStore } from "@/lib/store";
export default function Metricas() {
  const t = useTurma(), { db, update } = useStore();
  if (!t) return null;
  const al = alunos(db, t.id), r = [...db.recs].reverse().find((x) => x.t === t.id && x.st === "pendente");
  const add = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; update((d) => { d.crit.push({ id: uid(), t: t.id, nome: v.nome.trim(), peso: +v.peso || 10 }); }); e.currentTarget.reset(); };
  return (
    <Cols c={{ xs: "1fr", lg: "1fr 1.2fr 1fr" }}>
      <Panel title="Critérios de Acompanhamento">
        {db.crit.filter((c) => c.t === t.id).map((c) => <Box key={c.id}><Prog label={c.nome} value={c.peso} /><Button size="small" color="error" onClick={() => update((d) => { d.crit = d.crit.filter((x) => x.id !== c.id); })}>remover</Button></Box>)}
        <Stack component="form" onSubmit={add} direction="row" spacing={1} my={2}><TextField name="nome" label="Novo critério" required /><TextField name="peso" type="number" label="Peso %" defaultValue={10} sx={{ maxWidth: 110 }} /><Button type="submit" variant="outlined">Add</Button></Stack>
        <Typography variant="h6">Tipo de Evidência</Typography>
        {([["at", "Atividades"], ["ses", "Sessões de Estudo"], ["chat", "Perguntas no Chat"]] as const).map(([k, n]) => <FormControlLabel key={k} sx={{ display: "flex" }} label={n} control={<Checkbox checked={db.evid[k]} onChange={() => update((d) => { d.evid[k] = !d.evid[k]; })} />} />)}
        <Typography variant="body2" color="text.secondary">Engajamento atual: {engaj(db, t.id)}%</Typography>
      </Panel>
      <Box><Panel title="Evolução da turma"><Line p={pts(db, t.id)} /></Panel><Box mt={2}><Panel title="Principais Dificuldades">{pub(db, t.id).map((a) => <Prog key={a.id} label={a.titulo} value={al.length ? Math.round((al.filter((u) => !sent(db, a.id, u.id)).length / al.length) * 100) : 0} />)}{!pub(db, t.id).length && <Typography color="text.secondary">Sem dados.</Typography>}</Panel></Box></Box>
      <Panel title="Recomendação">{r ? <Stack spacing={2}><Typography>{r.prob}</Typography><Typography color="text.secondary">{r.acao}</Typography><RecActions r={r} /></Stack> : <Stack spacing={2}><Typography color="text.secondary">Nenhuma pendente.</Typography><Button variant="outlined" onClick={() => update((d) => { gerarRecs(d, t.id); })}>Analisar turma</Button></Stack>}</Panel>
    </Cols>
  );
}
