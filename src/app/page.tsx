"use client";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import Link from "next/link";
import Logo from "@/components/Logo";
export default function Home() {
  return (
    <Box sx={{ position: "relative", minHeight: "100dvh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <Box component="img" src="/predio.jpg" alt="Prédio de uma instituição de ensino" sx={{ position: "absolute", right: 0, top: 0, height: "100%", width: { xs: "100%", md: "36%" }, objectFit: "cover", opacity: { xs: 0.16, md: 1 }, maskImage: { md: "linear-gradient(90deg,transparent,#000 35%)" } }} />
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ position: "relative", px: { xs: 2, md: "6%" }, py: 2 }}>
        <Logo /><Stack direction="row" spacing={3} sx={{ display: { xs: "none", md: "flex" } }}><span>Sobre</span><span>Benefícios</span><span>FAQ</span></Stack>
        <Button component={Link} href="/login/professor" variant="contained">Entrar</Button>
      </Stack>
      <Container maxWidth={false} sx={{ position: "relative", flex: 1, display: "flex", alignItems: "center", px: { xs: 2, md: "6%" } }}>
        <Box maxWidth={540}>
          <Typography variant="h1" sx={{ fontSize: "clamp(2rem,4vw + 1rem,3.5rem)", mb: 2 }}>Aprender com apoio de IA, de forma inteligente.</Typography>
          <Typography color="text.secondary" fontSize="1.05rem" mb={3}>Uma plataforma que conecta professores e alunos em um ambiente de estudo orientado.</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button component={Link} href="/login/professor" variant="contained" size="large">Entrar como Professor →</Button>
            <Button component={Link} href="/login/aluno" variant="contained" color="secondary" size="large">Entrar como Aluno →</Button>
          </Stack>
        </Box>
      </Container>
      <Box component="svg" viewBox="0 0 100 20" preserveAspectRatio="none" sx={{ position: "relative", width: "100%", height: 90, display: "block" }}><path d="M0 8Q25 2 55 20H0Z" fill="#f2c14e" /><path d="M0 12Q25 6 45 20H0ZM40 20Q75 6 100 8V20Z" fill="#1f5a40" /></Box>
    </Box>
  );
}
