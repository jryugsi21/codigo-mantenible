class ServicioPedidos {
  constructor({ validador, calculadora, repositorio, notificador, impresorFactura }) {
    this.validador = validador;
    this.calculadora = calculadora;
    this.repositorio = repositorio;
    this.notificador = notificador;
    this.impresorFactura = impresorFactura;
  }

  crear(datosPedido) {
    this.validador.validar(datosPedido);

    const resumen = this.calculadora.calcular(
      datosPedido.productos,
      datosPedido.tipoCliente
    );

    const pedido = {
      id: `PED-${Date.now()}`,
      cliente: datosPedido.cliente.trim(),
      correo: datosPedido.correo.trim().toLowerCase(),
      direccion: datosPedido.direccion.trim(),
      tipoCliente: datosPedido.tipoCliente,
      productos: datosPedido.productos,
      resumen,
      estado: 'CREADO',
      fechaCreacion: new Date().toISOString()
    };

    this.repositorio.guardar(pedido);
    this.notificador.enviarConfirmacion(pedido);
    this.impresorFactura.imprimir(pedido);

    return pedido;
  }
}

module.exports = ServicioPedidos;
