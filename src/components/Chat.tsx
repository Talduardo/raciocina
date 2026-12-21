"use client";
import { Alert, Box, Button, Paper, Stack, Step, StepLabel, Stepper, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useEffect, useRef, useState } from "react";
import { ETAPAS, tutor } from "@/lib/ai";
import { uid, useStore } from "@/lib/store";
import { AVISO_CHAT } from "@/lib/consent";
import type { Atividade } from "@/lib/types";
/** Chat compartilhado: estudo orientado (com atividade) e conversa livre (sem atividade). */
export default function Chat({ sk, t, at, first }: { sk: string; t: string; at?: Atividade; first: string }) {
  const { db, me, update } = useStore(), [typing, setTyping] = useState(false), end = useRef<HTMLDivElement>(null);
  const s = db.ses.find((x) => x.a === me!.id && x.k === sk);
  useEffect(() => { if (!s) update((d) => { if (!d.ses.some((x) => x.a === me!.id && x.k === sk)) d.ses.push({ id: uid(), a: me!.id, k: sk, t, d: Date.now(), msgs: [{ r: "ia", x: first }] }); }); }, [s, update, me, sk, t, first]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [s?.msgs.length, typing]);
  if (!s) return null;
  const o = at?.modo === "Estudo orientado", n = s.msgs.filter((m) => m.r === "a").length, done = o && n >= 7;
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget, q = String(new FormData(f).get("q") ?? "").trim();
    if (!q || typing || !s) return;
    f.reset();
    update((d) => { d.ses.find((x) => x.id === s.id)!.msgs.push({ r: "a", x: q }); });
    setTyping(true);
    let x: string;
    try { x = await tutor.reply({ modo: at?.modo ?? "Conversa livre", etapa: n + 1, atividade: at, materiais: db.mat.filter((m) => m.t === t && m.vis === "Publicado"), historico: [...s.msgs, { r: "a", x: q }], pergunta: q }); } catch { x = "Não consegui responder agora. Tente novamente."; }
    update((d) => { d.ses.find((y) => y.id === s.id)!.msgs.push({ r: "ia", x }); });
    setTyping(false);
  }
  return (
    <Box>
      {o && <Box sx={{ overflowX: "auto", pb: 1 }}><Stepper activeStep={Math.min(n, 7)} alternativeLabel sx={{ minWidth: 640 }}>{ETAPAS.map((e) => <Step key={e}><StepLabel>{e}</StepLabel></Step>)}</Stepper></Box>}
      <Alert severity="info" sx={{ my: 2 }}>IA em modo simulado. {me!.consent?.treino ? AVISO_CHAT : "Suas conversas ficam registradas."}</Alert>
      <Stack spacing={1.5} mb={2}>
        {s.msgs.map((m, i) => <Paper key={i} variant="outlined" sx={{ p: 1.5, px: 2, maxWidth: { xs: "92%", md: "75%" }, alignSelf: m.r === "a" ? "flex-end" : "flex-start", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 4, ...(m.r === "a" && { bgcolor: "primary.main", color: "#fff", borderColor: "primary.main" }) }}>{m.x}</Paper>)}
        {typing && <Paper variant="outlined" sx={{ p: 1.5, px: 2, alignSelf: "flex-start", borderRadius: 4, color: "text.secondary" }}>Digitando...</Paper>}
        <div ref={end} />
      </Stack>
      {done ? <Button href={`/aluno/atividades/${at!.id}`} variant="contained" color="secondary">Voltar à atividade</Button> : (
        <Box component="form" onSubmit={send} sx={{ position: "sticky", bottom: 0, bgcolor: "background.default", py: 1.5, display: "flex", gap: 1 }}>
          <TextField name="q" placeholder={o ? "Digite sua resposta..." : "Digite sua pergunta..."} autoComplete="off" required autoFocus />
          <Button type="submit" variant="contained" endIcon={<SendIcon />} sx={{ px: 3 }}>Enviar</Button>
        </Box>
      )}
    </Box>
  );
}
