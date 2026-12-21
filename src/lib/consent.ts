/**
 * Configuração do aviso e da autorização de uso de dados.
 * ATENÇÃO: os textos são um rascunho técnico e precisam de revisão jurídica antes de uso com pessoas reais.
 */
export const CONSENT_VERSION = "2026-12-v1";
/** true: sem autorizar o treinamento não é possível usar o Raciocina. Veja o README (Privacidade) antes de manter true com menores. */
export const TREINO_OBRIGATORIO = true;
/** Preencha com os dados reais de quem controla os dados. */
export const CONTROLADOR = { nome: "[NOME DO RESPONSÁVEL PELO PROJETO]", contato: "[E-MAIL DE CONTATO]" };
export const DADOS_COLETADOS = ["Suas conversas com a IA (estudo orientado e conversa livre)", "Suas respostas às atividades", "As fontes e materiais que você enviar", "Quizzes e flashcards que você gerar", "Dados de uso, como datas e tempo de estudo"];
export const FINALIDADE_TREINO = "treinar, avaliar e melhorar o Raciocina (a IA de estudo e os recursos da plataforma)";
export const AVISO_CHAT = "Suas conversas poderão ser usadas para treinar e melhorar o Raciocina, conforme a autorização dada.";
