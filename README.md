# SINARA

Sitio institucional en Next.js, TypeScript y Tailwind CSS. La salida estática se genera en `out/` para facilitar el alojamiento y la conexión posterior con un CMS.

## Desarrollo

```bash
pnpm install
pnpm dev
```

El proyecto utiliza `pnpm` y `pnpm-lock.yaml`; instala las dependencias con `pnpm install`, sin mezclarlo con `npm install`. El comando de desarrollo es `pnpm dev` (también funciona `npm run dev`); `npm run dv` no existe.

Si Windows bloquea el puerto 3000 con `EACCES`, utiliza otro puerto:

```bash
pnpm dev --port 3100
```

En ese caso, abre `http://localhost:3100`.

## Producción

```bash
pnpm build
```

Next.js exporta el sitio estático y las páginas de detalle a `out/`. El contenido público está centralizado en `data/site-content.ts` y tipado en `types/index.ts`. Los contratos para una futura API o CMS están preparados en `types/cms.ts`. Las ilustraciones en `components/Artwork.tsx` son conceptos visuales: sustitúyelas por fotografías autorizadas de las instalaciones antes de presentar imágenes reales del centro.

La sección de contacto muestra una dirección, un teléfono, un correo y un perfil social ficticios, identificados como datos de demostración. El correo utiliza el dominio reservado `.example` y los datos se muestran como texto. Los datos oficiales de contacto, de tecnología y el contenido clínico detallado siguen pendientes de confirmación por SINARA. No hay formularios de captación, citas, inicio de sesión ni diagnóstico.

## GitHub Pages

El repositorio de publicación es `https://github.com/Mcastilloctrl/SINARA` y la URL prevista es `https://mcastilloctrl.github.io/SINARA/`.

En **Settings → Pages → Build and deployment → Source**, selecciona **GitHub Actions**. El flujo `.github/workflows/deploy-pages.yml` instala las dependencias con el lockfile, exporta `out/` y publica cada cambio enviado a `main`. También permite ejecutar la publicación desde **Actions → Deploy SINARA to GitHub Pages → Run workflow**.

El flujo obtiene de GitHub Pages `NEXT_PUBLIC_BASE_PATH` y `NEXT_PUBLIC_SITE_URL` para adaptar las rutas, los recursos, los metadatos, `robots.txt` y el sitemap. Sin estas variables se conserva la publicación en la raíz del dominio original.

Para comprobar localmente la compilación de Pages en PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/SINARA"
$env:NEXT_PUBLIC_SITE_URL = "https://mcastilloctrl.github.io/SINARA"
pnpm build
```

Para volver al desarrollo habitual, elimina las variables de esa sesión:

```powershell
Remove-Item Env:NEXT_PUBLIC_BASE_PATH, Env:NEXT_PUBLIC_SITE_URL
```
