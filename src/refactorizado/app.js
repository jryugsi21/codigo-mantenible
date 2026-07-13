const path = require('path');
const ServicioPedidos = require('./aplicacion/ServicioPedidos');
const CalculadoraPedido = require('./dominio/CalculadoraPedido');
const PoliticaDescuentoRegular = require('./dominio/descuentos/PoliticaDescuentoRegular');
const PoliticaDescuentoPremium = require('./dominio/descuentos/PoliticaDescuentoPremium');
const PoliticaDescuentoMayorista = require('./dominio/descuentos/PoliticaDescuentoMayorista');
const ValidadorPedido = require('./validacion/ValidadorPedido');
const RepositorioPedidosArchivo = require('./infraestructura/RepositorioPedidosArchivo');
const NotificadorConsola = require('./infraestructura/NotificadorConsola');
const ImpresorFacturaConsola = require('./infraestructura/ImpresorFacturaConsola');

// En este archivo se conectan las piezas del sistema.
// Así, cada clase conserva una responsabilidad concreta y puede reemplazarse fácilmente.
const politicasDescuento = {
  regular: new PoliticaDescuentoRegular(),
  premium: new PoliticaDescuentoPremium(),
  mayorista: new PoliticaDescuentoMayorista()
};

const servicioPedidos = new ServicioPedidos({
  validador: new ValidadorPedido(),
  calculadora: new CalculadoraPedido(politicasDescuento),
  repositorio: new RepositorioPedidosArchivo(
    path.join(__dirname, '../../data/pedidos-refactorizados.json')
  ),
  notificador: new NotificadorConsola(),
  impresorFactura: new ImpresorFacturaConsola()
});

const pedidoEjemplo = {
  cliente: 'Ana López',
  correo: 'ana@example.com',
  direccion: 'Quito',
  tipoCliente: 'premium',
  productos: [
    { nombre: 'Teclado', precio: 45, cantidad: 2 },
    { nombre: 'Monitor', precio: 220, cantidad: 1 }
  ]
};

try {
  servicioPedidos.crear(pedidoEjemplo);
} catch (error) {
  console.error(`No se pudo crear el pedido: ${error.message}`);
  process.exitCode = 1;
}
