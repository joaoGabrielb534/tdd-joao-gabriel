class ContaBancaria {
    constructor(saldoInicial = 0) {
        this.saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor <= 0) throw new Error('Valor inválido para depósito');
        this.saldo += valor;
    }

    sacar(valor) {
        if (valor <= 0) throw new Error('Valor inválido para saque');
        if (valor > this.saldo) throw new Error('Saldo insuficiente');
        this.saldo -= valor;
    }

    consultarSaldo() {
        console.log(`Saldo atual: R$${this.saldo}`);
        return this.saldo;
    }
}

module.exports = ContaBancaria;
