const ContaBancaria = require('./ContaBancaria');

test('deve depositar corretamente', () => {
  const conta = new ContaBancaria(100);
  conta.depositar(50);
  expect(conta.saldo).toBe(150);
});
