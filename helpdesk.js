// ============================================
// 2 - Sistema de Triagem de Suporte Técnico / Helpdesk
// Execute com: node helpdesk.js
// ============================================

const categoriaChamado = "bug"; // "financeiro", "bug", "acesso", "duvida"
const prejuizoEstimado = 5000;
const clienteEnterprise = false;

console.log("===== TRIAGEM DO TICKET =====");

// ETAPA 1 - Roteamento de departamento
// Usei switch / case: correspondência exata de texto com valores fixos.
switch (categoriaChamado) {
  case "financeiro":
    console.log("Direcionando ticket para a equipe de Faturamento e Cobrança.");
    break;
  case "bug":
    console.log("Direcionando ticket para a Engenharia de Software (Nível 2).");
    break;
  case "acesso":
  case "duvida":
    console.log("Direcionando ticket para o Atendimento Geral (Nível 1).");
    break;
  default:
    console.log("Erro: Categoria de chamado inválida.");
}

// ETAPA 2 - Prioridade e SLA
// Usei if / else if / else: faixas numéricas combinadas com operadores lógicos.
if (prejuizoEstimado < 0) {
  console.log("Erro: Valor de prejuízo inválido.");
} else if (prejuizoEstimado >= 10000 || clienteEnterprise) {
  console.log("Prioridade CRÍTICA: Atendimento imediato (SLA: 1 hora).");
} else if (prejuizoEstimado >= 1000 && prejuizoEstimado < 10000 && !clienteEnterprise) {
  console.log("Prioridade ALTA: Atendimento em até 4 horas.");
} else {
  // prejuizoEstimado < 1000 e não é Enterprise
  console.log("Prioridade NORMAL: Atendimento em até 24 horas.");
}
