const ContaBancaria = require('./contaBancaria');

test('não deve aceitar depósito negativo', () => {
  const conta = new ContaBancaria(100);
  expect(() => conta.depositar(-20)).toThrow('Valor inválido para depósito');
});

test('deve sacar corretamente', () => {
  const conta = new ContaBancaria(200);
  conta.sacar(50);
  expect(conta.saldo).toBe(150);
});

test('não deve permitir sacar valor maior que o saldo', () => {
  const conta = new ContaBancaria(100);
  expect(() => conta.sacar(200)).toThrow('Saldo insuficiente');
});

test('deve retornar o saldo atual', () => {
  const conta = new ContaBancaria(300);
  expect(conta.consultarSaldo()).toBe(300);
});
