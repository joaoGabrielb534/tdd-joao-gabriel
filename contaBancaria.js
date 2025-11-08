class ContaBancaria {
  constructor(saldoInicial = 0) {
    this.saldo = saldoInicial;
  }

  depositar(valor) {
    this.saldo += valor;
  }
}

module.exports = ContaBancaria;
