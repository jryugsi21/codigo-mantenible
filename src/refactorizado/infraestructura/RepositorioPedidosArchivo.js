const fs = require('fs');
const path = require('path');

class RepositorioPedidosArchivo {
  constructor(rutaArchivo) {
    this.rutaArchivo = rutaArchivo;
  }

  guardar(pedido) {
    const carpeta = path.dirname(this.rutaArchivo);
    fs.mkdirSync(carpeta, { recursive: true });

    const pedidos = this.leerPedidos();
    pedidos.push(pedido);
    fs.writeFileSync(this.rutaArchivo, JSON.stringify(pedidos, null, 2));
  }

  leerPedidos() {
    if (!fs.existsSync(this.rutaArchivo)) {
      return [];
    }

    const contenido = fs.readFileSync(this.rutaArchivo, 'utf8');
    return contenido.trim() ? JSON.parse(contenido) : [];
  }
}

module.exports = RepositorioPedidosArchivo;
