class NotificadorConsola {
  enviarConfirmacion(pedido) {
    console.log(`Confirmación enviada a ${pedido.correo}. Pedido: ${pedido.id}`);
  }
}

module.exports = NotificadorConsola;
