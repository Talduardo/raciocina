"use client";
import { Alert, Box, Button, Checkbox, Container, FormControlLabel, Stack, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Guard from "@/components/Guard";
import Logo from "@/components/Logo";
import { Panel } from "@/components/ui";
import { CONSENT_VERSION, CONTROLADOR, DADOS_COLETADOS, FINALIDADE_TREINO, TREINO_OBRIGATORIO } from "@/lib/consent";
import { useStore } from "@/lib/store";
function Conteudo() {
  const { me, update, logout } = useStore(), r = useRouter(), [termos, setTermos] = useState(false), [treino, setTreino] = useState(false), [resp, setResp] = useState("");
  const aluno = me!.role === "a", ok = me!.consent?.v === CONSENT_VERSION, home = aluno ? "/aluno" : "/professor";
  const podeAceitar = termos && (treino || !TREINO_OBRIGATORIO) && (!aluno || resp.trim().length > 2);
  const aceitar = () => { update((d) => { d.users.find((u) => u.id === me!.id)!.consent = { v: CONSENT_VERSION, em: new Date().toISOString(), treino, resp: aluno ? resp.trim() : undefined }; }); r.push(home); };
  const revogar = () => { if (confirm("Revogar a autorização? Você precisará autorizar de novo para continuar usando o Raciocina.")) update((d) => { delete d.users.find((u) => u.id === me!.id)!.consent; }); };
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
      <Stack alignItems="center" mb={3}><Logo /></Stack>
      <Stack spacing={2}>
        <Typography variant="h4" component="h1">Privacidade e uso dos seus dados</Typography>
        <Alert severity="warning" sx={{ fontWeight: 500 }}>Aviso importante: os dados que você gerar no Raciocina poderão ser usados para {FINALIDADE_TREINO}. Para usar a plataforma, é preciso ler e autorizar abaixo.</Alert>
        <Panel title="Quais dados serão usados"><Box component="ul" sx={{ m: 0, pl: 3 }}>{DADOS_COLETADOS.map((x) => <li key={x}>{x}</li>)}</Box></Panel>
        <Panel title="Como e por quê"><Typography>Finalidade: {FINALIDADE_TREINO}. Os dados não serão usados para publicidade. O professor vê apenas resumos e métricas da turma, e não o texto das suas conversas. Você pode revogar esta autorização a qualquer momento nesta página, e pode pedir a exclusão dos seus dados em {CONTROLADOR.contato}.</Typography><Typography mt={1} color="text.secondary" variant="body2">Responsável pelos dados: {CONTROLADOR.nome}.</Typography></Panel>
        {ok ? (
          <Panel title="Sua autorização"><Typography>Autorizado em {new Date(me!.consent!.em).toLocaleString("pt-BR")}. Treinamento: {me!.consent!.treino ? "autorizado" : "não autorizado"}.{me!.consent!.resp && ` Responsável: ${me!.consent!.resp}.`}</Typography><Stack direction="row" gap={1} mt={2}><Button variant="outlined" onClick={() => r.push(home)}>Voltar</Button><Button color="error" onClick={revogar}>Revogar autorização</Button></Stack></Panel>
        ) : (
          <Panel title="Autorização">
            <Stack spacing={1}>
              {aluno && <><Alert severity="info">Como o Raciocina é usado por menores de 18 anos, a autorização precisa ser dada por um pai, mãe ou responsável legal.</Alert><TextField label="Nome completo do responsável legal" value={resp} onChange={(e) => setResp(e.target.value)} required /></>}
              <FormControlLabel control={<Checkbox checked={termos} onChange={(e) => setTermos(e.target.checked)} />} label="Li e concordo com os termos de uso e o aviso de privacidade do Raciocina." />
              <FormControlLabel control={<Checkbox checked={treino} onChange={(e) => setTreino(e.target.checked)} />} label={`${aluno ? "Como responsável legal, autorizo" : "Autorizo"} o uso dos dados listados acima para ${FINALIDADE_TREINO}.${TREINO_OBRIGATORIO ? "" : " (opcional)"}`} />
              <Stack direction={{ xs: "column", sm: "row" }} gap={1} pt={1}>
                <Button variant="contained" color="secondary" disabled={!podeAceitar} onClick={aceitar}>Aceitar e continuar</Button>
                <Button variant="outlined" onClick={() => { logout(); r.push("/"); }}>Não autorizo</Button>
              </Stack>
              <Typography variant="caption" color="text.secondary">Sem a autorização não é possível usar o Raciocina.</Typography>
            </Stack>
          </Panel>
        )}
      </Stack>
    </Container>
  );
}
export default function Consentimento() { return <Guard skipConsent><Conteudo /></Guard>; }
