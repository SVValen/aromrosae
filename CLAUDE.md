# Aroma Rosae

Catálogo de velas para la abuela de Valentina. Lo usa una persona mayor desde el celular: el panel tiene que ser simple, con botones grandes y textos claros en español rioplatense.

- Todo el acceso a Supabase pasa por el servidor con `createServiceClient()` (`lib/supabase.ts`). RLS está activado sin políticas.
- Hay dos apps instalables: el catálogo (`app/manifest.ts`, scope `/`) y "Mis velas" (`/manifest-panel.webmanifest`, scope `/admin`, login en `/admin/ingresar`). Los íconos PNG salen de `app/iconos/[app]/[tam]`.
- `proxy.ts` protege `/admin` (menos `/admin/ingresar`) y `/api/admin`; cada handler de `/api/admin` vuelve a validar con `exigirSesion()`.
- Las fotos se achican en el navegador (`lib/subirFoto.ts`) antes de subirlas al bucket `fotos`.
- No se registran ventas: el stock se ajusta a mano desde el panel.
- Después de cada cambio de datos, `revalidatePath('/', 'layout')` refresca el catálogo público.
