class PoliticaDescuentoMayorista {
  calcular(subtotal) {
    const porcentaje = subtotal > 500 ? 0.20 : 0.10;
    return subtotal * porcentaje;
  }
}

module.exports = PoliticaDescuentoMayorista;
