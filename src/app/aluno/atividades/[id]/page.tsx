"use client";
import { Alert, Box, Button, Stack, TextField, Typography } from "@mui/material";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Cols, PageHead, Panel } from "@/components/ui";
import { fd, myAts } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function Atividade() {
  const { id } = useParams<{ id: string }>(), { db, me, update } = useStore(), r = useRouter(), [msg, setMsg] = useState("");
  const a = myAts(db, me!.id).find((x) => x.id === id), e = db.ent.find((x) => x.at === id && x.a === me!.id), m = db.mat.find((x) => x.id === a?.mref && x.vis === "Publicado");
  useEffect(() => { if (!a) r.replace("/aluno/atividades"); }, [a, r]);
  if (!a) return null;
  const save = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const txt = String(new FormData(ev.currentTarget).get("txt") ?? ""), enviar = ((ev.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "enviar" && !!txt.trim();
    update((d) => { const x = d.ent.find((y) => y.at === id && y.a === me!.id); if (x) { x.txt = txt; x.ok = enviar; } else d.ent.push({ at: id, a: me!.id, txt, ok: enviar }); });
    setMsg(enviar ? "Resposta enviada." : "Rascunho salvo.");
  };
  return (
    <>
      <Typography variant="body2" color="text.secondary" mb={1}><Link href="/aluno/atividades">Atividades</Link> › {a.titulo}</Typography>
      <PageHead title={a.titulo} sub={a.obj ? `Objetivo: ${a.obj}` : undefined} />
      <Cols c={{ xs: "1fr", lg: "2fr 1fr" }}>
        <Stack spacing={2}>
          <Panel title="Instruções"><Typography>{a.desc}</Typography>{m && <Box mt={2}><Typography fontWeight={600}>Material permitido: {m.titulo}</Typography><Typography variant="body2" color="text.secondary">{m.txt}</Typography></Box>}{a.modo !== "Sem IA" && <Button component={Link} href={`/aluno/estudo/${a.id}`} variant="contained" color="secondary" sx={{ mt: 2 }}>{a.modo === "Estudo orientado" ? "Iniciar estudo orientado" : "Abrir conversa com a IA"}</Button>}</Panel>
          <Panel title="Sua resposta">{e?.ok ? <Typography>{e.txt}</Typography> : <Stack component="form" onSubmit={save} spacing={2}>{msg && <Alert severity="success">{msg}</Alert>}<TextField name="txt" label="Sua resposta" defaultValue={e?.txt} multiline minRows={6} required /><Stack direction="row" gap={1} flexWrap="wrap"><Button type="submit" value="rascunho" variant="outlined">Salvar Rascunho</Button><Button type="submit" value="enviar" variant="contained" color="secondary">Enviar Resposta</Button></Stack></Stack>}</Panel>
        </Stack>
        <Panel title="Status"><Typography>{e?.ok ? "✔ Enviada" : e ? "✎ Rascunho salvo" : "◷ Não enviada"}</Typography><Typography fontWeight={600} mt={2}>Vencimento</Typography><Typography>📅 {fd(a.fim)}</Typography></Panel>
      </Cols>
    </>
  );
}
