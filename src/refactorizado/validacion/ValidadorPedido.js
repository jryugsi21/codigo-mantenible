class ValidadorPedido {
  validar(datosPedido) {
    const { cliente, correo, direccion, productos } = datosPedido;

    if (!cliente || !cliente.trim()) {
      throw new Error('El nombre del cliente es obligatorio.');
    }

    if (!correo || !correo.includes('@')) {
      throw new Error('El correo ingresado no es válido.');
    }

    if (!direccion || !direccion.trim()) {
      throw new Error('La dirección es obligatoria.');
    }

    if (!Array.isArray(productos) || productos.length === 0) {
      throw new Error('El pedido debe contener al menos un producto.');
    }

    productos.forEach((producto, indice) => {
      if (!producto.nombre || producto.precio <= 0 || producto.cantidad <= 0) {
        throw new Error(`El producto de la posición ${indice + 1} no es válido.`);
      }
    });
  }
}

module.exports = ValidadorPedido;
