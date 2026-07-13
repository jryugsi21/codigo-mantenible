class ImpresorFacturaConsola {
  imprimir(pedido) {
    console.log('\n====================================');
    console.log('FACTURA DEL PEDIDO');
    console.log(`Cliente: ${pedido.cliente}`);

    pedido.productos.forEach((producto) => {
      const totalLinea = producto.precio * producto.cantidad;
      console.log(`${producto.nombre} x ${producto.cantidad} = $${totalLinea.toFixed(2)}`);
    });

    console.log(`Subtotal: $${pedido.resumen.subtotal.toFixed(2)}`);
    console.log(`Descuento: $${pedido.resumen.descuento.toFixed(2)}`);
    console.log(`Impuesto: $${pedido.resumen.impuesto.toFixed(2)}`);
    console.log(`TOTAL: $${pedido.resumen.total.toFixed(2)}`);
    console.log(`Dirección: ${pedido.direccion}`);
    console.log('====================================\n');
  }
}

module.exports = ImpresorFacturaConsola;
