# KM Suplementos

Tienda con catálogo, carrito y pedido por WhatsApp. Cada cambio en `main` se publica solo en Vercel.

## Panel
Entra en `/panel`. Se entra con correo y clave; solo el correo guardado en la variable `PANEL_CORREO` de Vercel tiene acceso. La primera vez pide también el código de activación. Desde el panel cambias precios, productos, fotos, categorías, objetivos, WhatsApp y costo de envío. Los clientes ven el cambio en un minuto, más o menos.

**Si olvidas la clave:** en Vercel abre Storage → `km-suplementos-datos`, borra `privado/acceso.json` y vuelve a `/panel` con el código de activación. Los productos no se tocan.

## Cómo está hecho
- `index.html`, `estilos.css`, `js/`: la tienda. `js/datos.js` trae el catálogo inicial; lo que se edita en el panel se guarda encima.
- `api/datos.js`: lee y guarda el catálogo. `api/foto.js`: fotos. `api/sesion.js`: clave y sesión.
- Base de datos: Vercel Blob privado (`datos/tienda.json`, `fotos/`, `privado/acceso.json`).
- Variables en Vercel: `BLOB_READ_WRITE_TOKEN` o la conexión del almacén (la pone Vercel) `ACTIVACION_SHA256` (huella del código de activación) y `PANEL_CORREO` (correo con acceso al panel).

## Probar en tu computadora
`npm install`, luego `npm test` para las pruebas y `node pruebas/servidor.mjs` para abrir la tienda en `http://localhost:8130`.
