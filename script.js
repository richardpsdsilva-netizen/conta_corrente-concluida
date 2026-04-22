class Cliente {
    constructor(nome, cpf, agencia, conta) {
        this.nome = nome;
        this.cpf = cpf;
        this.agencia = agencia;
        this.conta = conta;
    }
}

class ContaCorrente {
    constructor(cliente) {
        this.cliente = cliente;
        this.saldo = 0;
        this.historico = []; // Array de extrato
    }

    depositar(valor) {
        if (valor <= 0 || isNaN(valor)) return false;
        
        this.saldo += valor;
        this.adicionarAoHistorico("Depósito", valor);
        return true;
    }

    sacar(valor) {
        if (valor <= 0 || valor > this.saldo || isNaN(valor)) {
            alert("Saldo insuficiente ou valor inválido!");
            return false;
        }
        
        this.saldo -= valor;
        this.adicionarAoHistorico("Saque", valor);
        return true;
    }

    adicionarAoHistorico(tipo, valor) {
        this.historico.push({
            tipo: tipo,
            valor: valor,
            data: new Date().toLocaleString(),
            saldoResultante: this.saldo
        });
    }
}

// Variável global para manter a conta ativa
let contaAtiva = null;

function validarCampos() {
    const campos = ["nome", "cpf", "agencia", "conta"];
    for (let id of campos) {
        if (document.getElementById(id).value.trim() === "") {
            alert(`O campo ${id} é obrigatório!`);
            return false;
        }
    }
    return true;
}

function atualizarInterface() {
    const extratoDiv = document.getElementById("extrato");
    const infoCliente = document.getElementById("info-cliente");
    
    // Atualiza dados do cliente
    infoCliente.innerHTML = `
        <strong>Cliente:</strong> ${contaAtiva.cliente.nome} | 
        <strong>Agência:</strong> ${contaAtiva.cliente.agencia} | 
        <strong>Conta:</strong> ${contaAtiva.cliente.conta} | 
        <strong>Saldo:</strong> R$ ${contaAtiva.saldo.toFixed(2)}
    `;

    // Atualiza a lista do extrato (Array de extrato)
    extratoDiv.innerHTML = contaAtiva.historico.map(op => `
        <div class="operacao ${op.tipo.toLowerCase()}">
            <span>${op.data} - ${op.tipo}</span>
            <strong>${op.tipo === "Saque" ? "-" : "+"} R$ ${op.valor.toFixed(2)}</strong>
        </div>
    `).reverse().join("");
}

function processar(tipo) {
    // Se for a primeira vez, cria a conta
    if (!contaAtiva) {
        if (!validarCampos()) return;
        
        let cliente = new Cliente(
            document.getElementById("nome").value,
            document.getElementById("cpf").value,
            document.getElementById("agencia").value,
            document.getElementById("conta").value
        );
        contaAtiva = new ContaCorrente(cliente);
        
        // Bloqueia campos de cadastro após criar
        document.querySelectorAll(".cadastro input").forEach(i => i.disabled = true);
    }

    let valor = parseFloat(document.getElementById("valor").value);
    
    if (tipo === 'deposito') {
        if(contaAtiva.depositar(valor)) limparInput();
    } else {
        if(contaAtiva.sacar(valor)) limparInput();
    }

    atualizarInterface();
}

function limparInput() {
    document.getElementById("valor").value = "";
}

function limparTudo() {
    location.reload(); // Forma mais simples de resetar o sistema
}