el dashboard es indiferente, no lo quiero, lo que si quiero es el perfil del vendedor, asi la gente puede ver quienes son los vendedores de, en resumen, elimina el dashboard, el footer mejoralo, si la informacion incrementa, tengo que agregar los campos al google sheets

# CarMarket - Plataforma de Venta de Autos Particulares

Una aplicación moderna y responsiva construida con Next.js para vender y comprar autos de particulares con integración directa a Google Sheets y contacto por WhatsApp.

## Características

✓ **Búsqueda en tiempo real** - Encuentra autos por marca, modelo o descripción
✓ **Filtros avanzados** - Filtra por marca, rango de años y rango de precios
✓ **Galería de imágenes** - Visualiza múltiples fotos de cada vehículo con modal interactivo
✓ **Contacto por WhatsApp** - Comunícate directamente con vendedores
✓ **Responsive** - Funciona perfectamente en móvil, tablet y desktop
✓ **Integración Google Sheets** - Gestiona los autos desde una hoja de cálculo
✓ **Sin intermediarios** - Conexión directa vendedor-comprador
✓ **Tecnología moderna** - Next.js 16, React 19, Tailwind CSS, TypeScript

## Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Una cuenta de Google (para crear Google Sheets)

## Instalación Rápida

### 1. Descargar/Clonar el proyecto

\`\`\`bash
git clone <repository-url>
cd car-sales-website
npm install
\`\`\`

### 2. Configurar Google Sheets

#### Crear la Hoja de Google Sheets

1. Ve a [Google Sheets](https://sheets.google.com) y crea una nueva hoja
2. En la **primera fila**, crea exactamente estas columnas (respeta mayúsculas):
   - `Fecha de publicación`
   - `Fotos`
   - `Marca`
   - `Modelo`
   - `Año`
   - `Kilometraje`
   - `Descripción`
   - `Precio`
   - `Número de WhatsApp`

#### Agregar Datos de Autos

Ejemplo de cómo llenar los datos:

| Fecha de publicación | Fotos | Marca | Modelo | Año | Kilometraje | Descripción | Precio | Número de WhatsApp |
|---|---|---|---|---|---|---|---|---|
| 2024-11-17 | https://ejemplo.com/foto1.jpg,https://ejemplo.com/foto2.jpg | Toyota | Corolla | 2020 | 45000 | Excelente estado, un dueño | 1850000 | 5491234567890 |
| 2024-11-16 | https://ejemplo.com/foto3.jpg | Honda | Civic | 2019 | 62000 | Auto confiable | 1650000 | 5491987654321 |

**Notas importantes:**
- **Fecha de publicación**: Formato YYYY-MM-DD (ej: 2024-11-17)
- **Fotos**: URLs públicas separadas por comas, sin espacios (ej: `url1.jpg,url2.jpg`)
- **Año, Kilometraje, Precio**: Deben ser números sin símbolos
- **Número de WhatsApp**: Con código de país (ej: 5491234567890 para Argentina)
- Las columnas deben estar exactamente como se muestran arriba

#### Obtener el URL de Exportación CSV

1. Abre tu Google Sheet completado
2. En la URL, copia el ID que está entre `/d/` y `/edit`:
   \`\`\`
   https://docs.google.com/spreadsheets/d/{ID_AQUI}/edit
   \`\`\`
3. Construye la URL de exportación CSV:
   \`\`\`
   https://docs.google.com/spreadsheets/d/{ID}/export?format=csv
   \`\`\`
4. Reemplaza `{ID}` con el ID que copiaste

#### Compartir la Hoja (Importante)

1. Haz clic en "Compartir" (esquina superior derecha)
2. Cambia a "Cualquiera que tenga el enlace"
3. Selecciona permiso "Visualizador"
4. Guarda los cambios

### 3. Configurar Variables de Entorno

1. Copia el archivo `.env.local.example` a `.env.local`:
   \`\`\`bash
   cp .env.local.example .env.local
   \`\`\`

2. Edita `.env.local` y reemplaza la URL CSV:
   \`\`\`
   NEXT_PUBLIC_GOOGLE_SHEETS_URL=https://docs.google.com/spreadsheets/d/1ABC123XYZ.../export?format=csv
   \`\`\`

### 4. Ejecutar en Desarrollo

\`\`\`bash
npm run dev
\`\`\`

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

\`\`\`
├── app/
│   ├── layout.tsx              # Layout principal con metadata
│   ├── page.tsx                # Página de inicio
│   └── globals.css             # Estilos globales con Tailwind
├── components/
│   ├── header.tsx              # Encabezado con navegación
│   ├── hero.tsx                # Sección hero con búsqueda
│   ├── cars-grid.tsx           # Grid principal de autos
│   ├── car-card.tsx            # Tarjeta individual de auto
│   ├── filters.tsx             # Panel de filtros
│   ├── image-gallery.tsx       # Modal de galería de imágenes
│   └── footer.tsx              # Pie de página
├── hooks/
│   └── use-car-store.ts        # Store global con Zustand
├── services/
│   ├── google-sheets.ts        # Servicio para obtener datos CSV
│   └── whatsapp.ts             # Servicio para generar links WhatsApp
├── types/
│   └── car.ts                  # Tipos e interfaces TypeScript
├── public/                     # Assets estáticos
├── .env.local.example          # Plantilla de variables de entorno
└── README.md                   # Este archivo
\`\`\`

## Cómo Funciona

### Carga de Datos

1. La aplicación lee el CSV directamente desde Google Sheets
2. Los datos se cachean en el navegador para mejor rendimiento
3. Si hay error, muestra datos de demostración

### Búsqueda

- Busca por marca, modelo o descripción en tiempo real
- No requiere presionar Enter, filtra mientras escribes

### Filtros

- **Marca**: Selecciona una marca (checkbox)
- **Año**: Rango mínimo y máximo
- **Precio**: Rango mínimo y máximo en moneda local
- Los filtros se aplican instantáneamente sin recargar la página

### Contacto WhatsApp

1. Usuario hace clic en "Contactar"
2. Se abre WhatsApp Web con un mensaje predefinido
3. El mensaje incluye marca, modelo, año y precio del auto
4. El número se obtiene de la columna "Número de WhatsApp"

### Galería de Imágenes

1. Click en la foto principal o en "Ver Galería"
2. Se abre un modal con navegación por flechas
3. Puedes navegar con:
   - Flechas izquierda/derecha
   - Click en miniaturas
   - Teclado (← →)
4. Cierra con ESC o botón X

## Personalización

### Cambiar Colores

Edita `app/globals.css` y modifica los tokens de color CSS:

\`\`\`css
@theme inline {
  --color-primary: #2563eb;           /* Color principal */
  --color-accent: #f97316;            /* Color de acento */
  --color-background: #ffffff;        /* Fondo */
  --color-foreground: #1a1a1a;        /* Texto */
}
\`\`\`

### Cambiar Nombre de la Aplicación

Busca y reemplaza "CarMarket" en:
- `app/layout.tsx` (línea del title)
- `components/header.tsx` (logo)
- `components/footer.tsx` (nombre)

### Agregar Más Filtros

1. Edita `hooks/use-car-store.ts` y agrega campos al `FilterState`
2. Edita `components/filters.tsx` y agrega inputs para los nuevos filtros
3. Edita `components/cars-grid.tsx` y agrega la lógica de filtrado

### Cambiar Fuentes

Edita `app/layout.tsx` para importar diferentes fuentes de Google Fonts:

\`\`\`tsx
import { Inter, Poppins } from 'next/font/google'
\`\`\`

## Build y Deploy

### Build para Producción

\`\`\`bash
npm run build
npm start
\`\`\`

### Deploy en Vercel (Recomendado)

1. Sube el proyecto a GitHub
2. Ve a [Vercel.com](https://vercel.com)
3. Haz clic en "New Project"
4. Importa tu repositorio de GitHub
5. Agrega la variable de entorno:
   - `NEXT_PUBLIC_GOOGLE_SHEETS_URL` = tu URL CSV de Google Sheets
6. Haz clic en "Deploy"

### Deploy en Netlify

1. Conecta tu repositorio de GitHub
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Agrega variables de entorno en Site settings
5. Deploy automático en cada push

### Deploy en Servidor Propio

\`\`\`bash
npm run build
npm start
\`\`\`

Luego configura un reverse proxy (nginx/Apache) o usa PM2:

\`\`\`bash
npm install -g pm2
pm2 start "npm start" --name "carmarket"
\`\`\`

## Solución de Problemas

### No carga ningún auto

**Posibles causas:**
- El URL de Google Sheets es incorrecto
- La hoja no está compartida públicamente
- Los nombres de columnas no coinciden exactamente

**Solución:**
1. Verifica el URL en `.env.local`
2. Abre el URL en el navegador para ver si se descarga el CSV
3. Revisa la consola del navegador (F12) para ver errores
4. La app mostrará datos de demostración si hay error

### Las imágenes no cargan

**Posibles causas:**
- Las URLs no son públicas
- Las URLs están mal formateadas

**Solución:**
1. Verifica que las URLs tengan http:// o https://
2. Usa URLs directas a imágenes (no carpetas de Google Drive)
3. Intenta con URLs de ejemplo de Unsplash

### El WhatsApp no abre

**Posibles causas:**
- Número de teléfono mal formateado
- Sin código de país
- Número incorrecto

**Solución:**
1. Verifica que sea: `código_país + número` (ej: 5491234567890)
2. Prueba el número manualmente en WhatsApp
3. Asegúrate que no haya espacios ni guiones

### Filtros no funcionan

**Solución:**
1. Verifica que los datos sean válidos (números para año/precio)
2. Recarga la página (Ctrl+R)
3. Revisa la consola para errores

## Mejoras Futuras

Posibles features a agregar:
- [ ] Agregar base de datos (Supabase, Neon)
- [ ] Sistema de usuarios y favoritos
- [ ] Carrito de comparación
- [ ] Mapa de ubicación con Google Maps
- [ ] Sistema de reseñas y ratings
- [ ] Notificaciones de nuevos autos
- [ ] Dashboard administrativo
- [ ] Estadísticas y analytics

## Recursos Útiles

- [Documentación Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Zustand](https://github.com/pmndrs/zustand)
- [Lucide Icons](https://lucide.dev)

## Licencia

Distribuido bajo la licencia MIT. Ver archivo `LICENSE` para más detalles.

## Soporte

Si tienes problemas:
1. Revisa esta sección de solución de problemas
2. Consulta la documentación oficial
3. Verifica los logs de la consola (F12)
4. Abre un issue en el repositorio

---

**Versión:** 2.0.0 (Next.js)
**Última actualización:** Noviembre 2024
**Mantenedor:** CarMarket Team
