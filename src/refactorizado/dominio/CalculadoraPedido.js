class CalculadoraPedido {
  constructor(politicasDescuento, tasaImpuesto = 0.15) {
    this.politicasDescuento = politicasDescuento;
    this.tasaImpuesto = tasaImpuesto;
  }

  calcular(productos, tipoCliente) {
    const subtotal = productos.reduce(
      (acumulado, producto) => acumulado + producto.precio * producto.cantidad,
      0
    );

    const politica = this.politicasDescuento[tipoCliente];
    if (!politica) {
      throw new Error(`No existe una política para el cliente: ${tipoCliente}`);
    }

    const descuento = politica.calcular(subtotal);
    const baseImponible = subtotal - descuento;
    const impuesto = baseImponible * this.tasaImpuesto;

    return {
      subtotal: this.redondear(subtotal),
      descuento: this.redondear(descuento),
      impuesto: this.redondear(impuesto),
      total: this.redondear(baseImponible + impuesto)
    };
  }

  redondear(valor) {
    return Number(valor.toFixed(2));
  }
}

module.exports = CalculadoraPedido;
