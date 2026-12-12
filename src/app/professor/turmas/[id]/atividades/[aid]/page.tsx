"use client";
import { Button, MenuItem, Stack, TextField } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { Panel } from "@/components/ui";
import { useTurma } from "@/lib/hooks";
import { uid, useStore } from "@/lib/store";
import type { Atividade } from "@/lib/types";
export default function AtividadeForm() {
  const t = useTurma(), { aid } = useParams<{ aid: string }>(), { db, update } = useStore(), r = useRouter();
  if (!t) return null;
  const a = db.ativ.find((x) => x.id === aid && x.t === t.id), sh = { slotProps: { inputLabel: { shrink: true } } };
  const save = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>, st = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value as Atividade["status"] | undefined;
    const d = { t: t.id, titulo: v.titulo.trim(), tipoResp: v.tipoResp, desc: v.desc, obj: v.obj, mref: v.mref, modo: v.modo as Atividade["modo"], ini: v.ini, fim: v.fim, status: st ?? "Rascunho" };
    update((x) => { const y = x.ativ.find((z) => z.id === a?.id); if (y) Object.assign(y, d); else x.ativ.push({ id: uid(), ...d }); });
    r.push(`/professor/turmas/${t.id}/atividades`);
  };
  return (
    <Panel title={a ? "Editar Atividade" : "Nova Atividade"}>
      <Stack component="form" onSubmit={save} spacing={2}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}><TextField name="titulo" label="Título" defaultValue={a?.titulo} required /><TextField select name="tipoResp" label="Tipo de resposta" defaultValue={a?.tipoResp ?? "Exercícios"}>{["Exercícios", "Texto", "Quiz"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField></Stack>
        <TextField name="desc" label="Descrição / enunciado" defaultValue={a?.desc} multiline minRows={3} required />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextField name="obj" label="Objetivo de aprendizagem" defaultValue={a?.obj} />
          <TextField select name="mref" label="Material de referência" defaultValue={a?.mref ?? ""}><MenuItem value="">Nenhum</MenuItem>{db.mat.filter((m) => m.t === t.id).map((m) => <MenuItem key={m.id} value={m.id}>{m.titulo}</MenuItem>)}</TextField>
          <TextField select name="modo" label="Modo de IA" defaultValue={a?.modo ?? "Estudo orientado"}>{["Estudo orientado", "Conversa livre", "Sem IA"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField>
        </Stack>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}><TextField name="ini" type="date" label="Início" defaultValue={a?.ini} {...sh} /><TextField name="fim" type="date" label="Vencimento" defaultValue={a?.fim} {...sh} /><TextField select label="Turma / grupo" defaultValue="todos"><MenuItem value="todos">Todos da turma</MenuItem></TextField></Stack>
        <Stack direction="row" gap={1} flexWrap="wrap"><Button href={`/professor/turmas/${t.id}/atividades`} variant="outlined">Cancelar</Button><Button type="submit" value="Rascunho" variant="outlined">Salvar rascunho</Button><Button type="submit" value="Publicada" variant="contained" color="secondary">Publicar Atividade</Button></Stack>
      </Stack>
    </Panel>
  );
}
