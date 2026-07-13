const test = require('node:test');
const assert = require('node:assert/strict');
const ValidadorPedido = require('../src/refactorizado/validacion/ValidadorPedido');

test('rechaza un pedido sin productos', () => {
  const validador = new ValidadorPedido();

  assert.throws(
    () =>
      validador.validar({
        cliente: 'Ana López',
        correo: 'ana@example.com',
        direccion: 'Quito',
        productos: []
      }),
    /al menos un producto/
  );
});
