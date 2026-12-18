# Aroma Rosae · Catálogo de velas

Catálogo online de velas artesanales con un panel simple para cargar productos y stock.
Los clientes ven el catálogo y piden por WhatsApp (no hay pagos ni carrito con checkout).

- **Catálogo público:** `/` y `/producto/[id]`. Búsqueda, categorías, aromas, "Mi pedido" que se envía en un solo mensaje de WhatsApp.
- **Panel:** `/admin` (pide usuario y contraseña en `/login`). Agregar / editar / borrar velas, fotos, stock con botones + y −, ocultar del catálogo, datos del negocio (WhatsApp, Instagram, logo) y cambio de contraseña.

## Stack
Next.js 16 (App Router) + Tailwind 4 + Supabase (Postgres + Storage). Deploy en Vercel.

## Variables de entorno
| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave service role (solo servidor) |
| `AUTH_SECRET` | Secreto para firmar la cookie de sesión |
| `NEXT_PUBLIC_BASE_URL` | URL pública, ej. `https://aromarosae.vercel.app` (links de WhatsApp y vista previa) |

## Base de datos
Correr `supabase/schema.sql` una vez en el SQL Editor de un proyecto vacío. Crea las tablas `negocio`, `productos`, `usuarios` y el bucket público `fotos`.
Para crear un usuario del panel:

```sql
insert into usuarios (usuario, nombre, password_hash)
values ('usuario', 'Nombre', '<hash bcrypt>');
```

El hash se genera con `node -e "console.log(require('bcryptjs').hashSync('LA_CONTRASEÑA', 10))"`.
