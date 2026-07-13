const test = require('node:test');
const assert = require('node:assert/strict');
const CalculadoraPedido = require('../src/refactorizado/dominio/CalculadoraPedido');
const PoliticaDescuentoPremium = require('../src/refactorizado/dominio/descuentos/PoliticaDescuentoPremium');

// Esta prueba comprueba una regla importante sin guardar archivos ni imprimir facturas.
test('calcula descuento premium e impuesto correctamente', () => {
  const calculadora = new CalculadoraPedido({
    premium: new PoliticaDescuentoPremium()
  });

  const resultado = calculadora.calcular(
    [{ nombre: 'Monitor', precio: 200, cantidad: 2 }],
    'premium'
  );

  assert.deepEqual(resultado, {
    subtotal: 400,
    descuento: 60,
    impuesto: 51,
    total: 391
  });
});
