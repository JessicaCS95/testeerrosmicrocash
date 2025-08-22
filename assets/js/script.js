const listaErros = {
            "AB03": { motivo: "Transação interrompida devido a timeout no Sistema de Pagamentos Instantâneo (PIX)" },
            "AB09": { motivo: "Dados Transação interrompida devido a erro no participante do usuário recebedor" },
            "AC03": { motivo: "Número da agência e/ou conta transacional do usuário recebedor inexistente ou inválido." },
            "AC06": { motivo: "Conta transacional do usuário recebedor encontra-se bloqueada." },
            "AC07": { motivo: "Número da conta transacional do usuário recebedor encerrada." },
            "AC14": { motivo: "Tipo incorreto para a conta transacional do usuário recebedor." },
            "AG03": { motivo: "Tipo de transação não é suportado/autorizado na conta transacional do usuário recebedor. Exemplo: transferência para conta salário" },
            "AM02": { motivo: "Ordem de pagamento/devolução em valor que faz superar o limite permitido para o tipo de conta transacional creditada" },
            "AM09": { motivo: "Devolução de pagamento em valor que faz superar o valor da ordem de pagamento instantâneo correspondente." },
            "BE01": { motivo: "CPF/CNPJ do usuário recebedor não é consistente com o titular daconta transacional especificada." },
            "BE17": { motivo: "QR Code rejeitado pelo participante do usuário recebedor." },
            "CH11": { motivo: "CPF/CNPJ do usuário recebedor incorreto." },
            "DS04": { motivo: "Ordem rejeitada pelo participante do usuário recebedor." },
            "DS24": { motivo: "Ordem rejeitada por extrapolação do tempo decorrido entre o envio da pain.013 e o recebimento da pacs.008 correspondente pelo participante do usuário recebedor" },
            "ED05": { motivo: "Erro no processamento do pagamento instantâneo (erro genérico)." },
            "RR04": { motivo: "Ordem de pagamento em que o usuário pagador é sancionado por resolução do Conselho de Segurança das Nações Unidas (CSNU). Nos casos em que o usuário recebedor for o sancionado, a ordem de pagamento não deve ser rejeitada." },
        };

  const form = document.getElementById("formErro");
const resultadoDiv = document.getElementById("resultado");
const inputCodigo = document.getElementById("codigo");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const codigo = inputCodigo.value.trim().toUpperCase();

  if (codigo === "") {
    resultadoDiv.style.display = "none";
    return;
  }

  if (listaErros[codigo]) {
    resultadoDiv.innerHTML = `
      <strong>Motivo:</strong> ${listaErros[codigo].motivo}<br>
    `;
  } else {
    resultadoDiv.innerHTML = `<strong>Erro:</strong> Código "${codigo}" não encontrado.`;
  }
  resultadoDiv.style.display = "block";
});

// Esconde o resultado se o campo for apagado
inputCodigo.addEventListener("input", function () {
  if (this.value.trim() === "") {
    resultadoDiv.style.display = "none";
  }
});