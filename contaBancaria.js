class ContaBancaria {
    constructor(saldoInicial = 0) {
        this.saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor <= 0) throw new Error('Valor inválido para depósito');
        this.saldo += valor;
    }

    sacar(valor) {
        this.saldo -= valor;
    }
}

module.exports = ContaBancaria;
