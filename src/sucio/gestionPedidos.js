const fs = require('fs');
const path = require('path');

// Aquí se guardan todos los pedidos mientras el programa está funcionando.
let x = [];

// Esta función hace prácticamente todo el proceso del pedido.
function p(c, ps, t, e, d) {
  // Validamos algunos datos.
  if (c == null || c == '') {
    console.log('Error: no existe cliente');
    return;
  }

  if (ps == null || ps.length == 0) {
    console.log('Error: no existen productos');
    return;
  }

  if (e == null || e == '') {
    console.log('Error: falta el correo');
    return;
  }

  let s = 0;
  for (let i = 0; i < ps.length; i++) {
    if (ps[i].precio <= 0 || ps[i].cantidad <= 0) {
      console.log('Error: producto incorrecto');
      return;
    }
    s = s + ps[i].precio * ps[i].cantidad;
  }

  let des = 0;
  if (t == 'premium') {
    des = s * 0.15;
  } else if (t == 'mayorista') {
    if (s > 500) {
      des = s * 0.20;
    } else {
      des = s * 0.10;
    }
  } else {
    if (s > 300) {
      des = s * 0.05;
    }
  }

  let imp = (s - des) * 0.15;
  let tot = s - des + imp;

  // Armamos el pedido.
  let o = {
    id: Date.now(),
    cliente: c,
    correo: e,
    direccion: d,
    tipo: t,
    productos: ps,
    subtotal: s,
    descuento: des,
    impuesto: imp,
    total: tot,
    estado: 'CREADO'
  };

  x.push(o);

  // Guardamos directamente en un archivo.
  const ruta = path.join(__dirname, '../../data/pedidos-sucios.json');
  fs.writeFileSync(ruta, JSON.stringify(x, null, 2));

  console.log('Correo enviado a ' + e + ': su pedido fue creado');
  console.log('====================================');
  console.log('FACTURA');
  console.log('Cliente: ' + c);

  // Volvemos a recorrer los productos para imprimirlos.
  let s2 = 0;
  for (let i = 0; i < ps.length; i++) {
    let valor = ps[i].precio * ps[i].cantidad;
    s2 = s2 + valor;
    console.log(ps[i].nombre + ' x ' + ps[i].cantidad + ' = $' + valor.toFixed(2));
  }

  // Repetimos las reglas de descuento para mostrar la factura.
  let des2 = 0;
  if (t == 'premium') {
    des2 = s2 * 0.15;
  } else if (t == 'mayorista') {
    if (s2 > 500) {
      des2 = s2 * 0.20;
    } else {
      des2 = s2 * 0.10;
    }
  } else {
    if (s2 > 300) {
      des2 = s2 * 0.05;
    }
  }

  let imp2 = (s2 - des2) * 0.15;
  let tot2 = s2 - des2 + imp2;
  console.log('Subtotal: $' + s2.toFixed(2));
  console.log('Descuento: $' + des2.toFixed(2));
  console.log('Impuesto: $' + imp2.toFixed(2));
  console.log('TOTAL: $' + tot2.toFixed(2));
  console.log('Dirección: ' + d);
  console.log('====================================');
}

const productos = [
  { nombre: 'Teclado', precio: 45, cantidad: 2 },
  { nombre: 'Monitor', precio: 220, cantidad: 1 }
];

p('Ana López', productos, 'premium', 'ana@example.com', 'Quito');
