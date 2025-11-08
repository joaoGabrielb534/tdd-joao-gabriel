const ContaBancaria = require('./contaBancaria');

test('não deve aceitar depósito negativo', () => {
  const conta = new ContaBancaria(100);
  expect(() => conta.depositar(-20)).toThrow('Valor inválido para depósito');
});

