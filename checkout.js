// ============================================
// 1 - Processador de Checkout de E-commerce
// Execute com: node checkout.js
// ============================================

const valorCompra = 350;
const clienteVip = false;
const formaPagamento = "pix"; // "pix", "boleto", "credito", "debito"

function processarCheckout() {
  console.log("===== RESUMO DO PEDIDO =====");

  // ETAPA 1 - Benefício por valor
  // Usei if / else if / else: são faixas numéricas e condições combinadas (&&, ||),
  // algo que o switch não consegue avaliar de forma natural.
  if (valorCompra <= 0) {
    console.log("Erro: Valor de compra inválido.");
    return; // encerra a lógica (não processa o pagamento)
  } else if (valorCompra < 100) {
    console.log("Frete padrão: R$ 20,00.");
  } else if ((valorCompra >= 100 && valorCompra < 300) || clienteVip) {
    // 100 a 299.99 (qualquer cliente) ou cliente VIP
    console.log("Benefício aplicado: Frete Grátis!");
  } else {
    // valorCompra >= 300 e clienteVip === false
    console.log("Benefício aplicado: Frete Grátis + 10% de desconto!");
  }

  // ETAPA 2 - Forma de pagamento
  // Usei switch / case: comparação de igualdade exata com valores fixos,
  // e o "credito"/"debito" compartilham o mesmo case (fall-through).
  switch (formaPagamento) {
    case "pix":
      console.log("Gerando QR Code com aprovação instantânea...");
      break;
    case "credito":
    case "debito":
      console.log("Conectando à operadora de cartão...");
      break;
    case "boleto":
      console.log("Gerando linha digitável com vencimento em 3 dias úteis...");
      break;
    default:
      console.log("Erro: Forma de pagamento não aceita.");
  }
}

processarCheckout();
