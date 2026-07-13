class PoliticaDescuentoRegular {
  calcular(subtotal) {
    // Un cliente regular recibe 5 % únicamente cuando supera los 300 dólares.
    return subtotal > 300 ? subtotal * 0.05 : 0;
  }
}

module.exports = PoliticaDescuentoRegular;
