"use client";
import { Alert, Box, Button, Stack, TextField, Typography } from "@mui/material";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import { useStore } from "@/lib/store";
export default function Login() {
  const { role } = useParams<{ role: string }>(), P = role !== "aluno", { login, ready } = useStore(), r = useRouter(), [err, setErr] = useState(""), [info, setInfo] = useState("");
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>, m = login(v.email, v.senha, P ? "p" : "a", v.codigo);
    m ? setErr(m) : r.push(P ? "/professor" : "/aluno");
  };
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { md: "1fr 1.3fr" }, minHeight: "100dvh" }}>
      <Stack alignItems="center" justifyContent="center" spacing={1} sx={{ background: "linear-gradient(160deg,#123b2a,#1f5a40)", color: "#fff", textAlign: "center", p: 4, minHeight: { xs: 200, md: "auto" } }}>
        <Logo size={32} color="#fff" stacked /><Typography>{P ? "Ensino mais inteligente, juntos." : "Aprender nunca foi tão fácil."}</Typography>
      </Stack>
      <Stack justifyContent="center" alignItems="center" sx={{ p: { xs: 3, md: 6 } }}>
        <Box component="form" onSubmit={submit} sx={{ width: "100%", maxWidth: 360 }}>
          <Typography variant="h5" textAlign="center" mb={3}>{P ? "Acesse sua conta" : "Acesse sua turma"}</Typography>
          <Stack spacing={2}>
            {err && <Alert severity="error">{err}</Alert>}{info && <Alert severity="info">{info}</Alert>}
            <TextField name="email" type="email" label="E-mail" required /><TextField name="senha" type="password" label="Senha" required />
            {!P && <TextField name="codigo" label="Código da turma (opcional)" />}
            <Button type="submit" variant="contained" color={P ? "primary" : "secondary"} size="large" disabled={!ready}>{P ? "Entrar" : "Entrar na turma"}</Button>
            <Alert severity="info" icon={false} sx={{ fontSize: 12 }}>Ao entrar pela primeira vez, você verá um aviso e precisará autorizar o uso dos seus dados para treinar o Raciocina.</Alert>
            <Alert severity="warning" icon={false} sx={{ fontSize: 12 }}>Demonstração: {P ? "prof@raciocina.dev" : "joao@raciocina.dev"} / senha123</Alert>
            <Stack direction="row" justifyContent="space-between" flexWrap="wrap">
              <Button size="small" onClick={() => setInfo("Recuperação de senha em breve.")}>Esqueceu a senha?</Button>
              <Button size="small" onClick={() => setInfo("Cadastro será liberado em breve. Use a conta de demonstração.")}>Criar conta</Button>
            </Stack>
            <Button component={Link} href={`/login/${P ? "aluno" : "professor"}`} size="small">Entrar como {P ? "aluno" : "professor"}</Button>
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
