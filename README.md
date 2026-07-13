# De Código Sucio a Código Mantenible

Proyecto académico de la para identificar malas prácticas y aplicar refactorización en JavaScript.

## Autor

**Jorge R. Yugsi**

## Caso práctico

El proyecto simula la creación de pedidos de una tienda. Incluye dos versiones:

- `src/sucio/gestionPedidos.js`: código funcional con nombres ambiguos, método largo, duplicación, alto acoplamiento y baja modularidad.
- `src/refactorizado/`: solución organizada por responsabilidades, con políticas de descuento, validación, persistencia, notificación y presentación separadas.

# Guía breve para exponer la actividad

1. El programa administra pedidos de una tienda y calcula descuentos e impuestos.
2. La primera versión funciona, pero toda la lógica está dentro de una sola función.
3. Se encontraron nombres ambiguos, duplicación, dependencia directa de archivos y consola, y violaciones a SRP, OCP y DIP.
4. En la refactorización se separaron validación, cálculo, persistencia, notificación e impresión.
5. Las políticas de descuento permiten agregar nuevos tipos de cliente sin modificar la calculadora.
6. Las pruebas verifican la regla de descuento premium y la validación de productos.
7. El beneficio principal es que el código ahora se puede leer, probar y ampliar con menor riesgo.

## Requisitos

- Node.js 18 o superior.
- No se necesitan librerías externas.

## Ejecución

```bash
npm run bad
npm start
npm test
```

Los pedidos generados se guardan dentro de la carpeta `data/`.

## Estructura principal

```text
src/
├── sucio/
│   └── gestionPedidos.js
└── refactorizado/
    ├── app.js
    ├── aplicacion/
    │   └── ServicioPedidos.js
    ├── dominio/
    │   ├── CalculadoraPedido.js
    │   └── descuentos/
    ├── infraestructura/
    └── validacion/
tests/
```

## Principios aplicados

- **SRP:** cada clase tiene una responsabilidad principal.
- **OCP:** las reglas de descuento se agregan como políticas independientes.
- **DIP:** el servicio recibe repositorio, notificador, calculadora y validador desde afuera.
- **DRY:** los cálculos se realizan una sola vez.
- **KISS:** métodos pequeños, nombres claros y flujo de ejecución directo.

## Comandos iniciales para Git

```bash
git init
git add .
git commit -m "Actividad de refactorizacion"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```
