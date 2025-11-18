# Configuración de Google Sheets para Venta de Autos

## Estructura de columnas en tu Google Sheet

Tu hoja de cálculo debe tener las siguientes columnas (en este orden exacto):

| Columna | Tipo | Ejemplo | Descripción |
|---------|------|---------|-------------|
| **Marca** | Texto | Toyota | Marca del auto |
| **Modelo** | Texto | Corolla | Modelo del auto |
| **Año** | Número | 2020 | Año de fabricación |
| **Kilómetraje** | Número | 45000 | Kilómetros recorridos |
| **Precio** | Número | 15000 | Precio en tu moneda |
| **Descripción** | Texto | Auto en perfecto estado | Descripción detallada |
| **Fotos** | Texto | https://imagen1.com,https://imagen2.com,https://imagen3.com | **URLs separadas por comas (sin espacios)** |
| **Número de WhatsApp** | Texto | +34600123456 | Tu número con código de país |
| **Fecha de Publicación** | Fecha | 2024-11-17 | Fecha de publicación (opcional) |

## Cómo agregar múltiples imágenes

### Opción 1: Separadas por comas (RECOMENDADO)
En la columna **Fotos**, coloca todas tus URLs separadas **solo por comas, sin espacios**:

\`\`\`
https://ejemplo.com/foto1.jpg,https://ejemplo.com/foto2.jpg,https://ejemplo.com/foto3.jpg,https://ejemplo.com/foto4.jpg
\`\`\`

### Ejemplo completo de una fila:
\`\`\`
Toyota,Corolla,2020,45000,15000,Auto en perfecto estado,https://images.com/corolla1.jpg,https://images.com/corolla2.jpg,https://images.com/corolla3.jpg,+34600123456,2024-11-17
\`\`\`

## Dónde obtener URLs de imágenes

### Opción A: Google Drive
1. Sube tus imágenes a una carpeta en Google Drive
2. Haz clic derecho en la imagen → "Obtener enlace"
3. Asegúrate de que esté compartida públicamente
4. Copia el link y extrae el ID: `https://drive.google.com/uc?export=view&id=AQUI_VA_EL_ID`

### Opción B: Servicios gratuitos
- **Imgbb.com** - Gratuito, sin límite de imágenes
- **Imgur.com** - Gratuito, hospedaje permanente
- **Cloudinary** - Gratuito con plan básico
- **Vercel Blob** - Integración directa en v0

### Opción C: Tu servidor web
Si tienes un servidor, sube las imágenes y usa los URLs directos

## Pasos para publicar tu Google Sheet

1. **Abre tu Google Sheet**
2. **Haz clic en "Compartir"** (esquina superior derecha)
3. **Selecciona "Cambiar a cualquiera que tenga el enlace"**
4. **Copia el URL de la hoja**
5. **Reemplaza `/edit` al final por:**
   \`\`\`
   /pub?output=csv
   \`\`\`
   
   Ejemplo:
   - Antes: `https://docs.google.com/spreadsheets/d/e/2PACX-1v.../edit`
   - Después: `https://docs.google.com/spreadsheets/d/e/2PACX-1v.../pub?output=csv`

6. **En v0, ve a "Vars"** en la barra lateral izquierda
7. **Agrega una nueva variable:**
   - **Nombre:** `NEXT_PUBLIC_GOOGLE_SHEETS_URL`
   - **Valor:** Tu URL en formato CSV (el que terminan en `/pub?output=csv`)

8. **Guarda y actualiza la página**

## Ejemplo de Google Sheet completo

| Marca | Modelo | Año | Kilómetraje | Precio | Descripción | Fotos | Número de WhatsApp | Fecha de Publicación |
|-------|--------|-----|------------|--------|-------------|-------|-------------------|---------------------|
| Toyota | Corolla | 2020 | 45000 | 15000 | Estado perfecto | https://images.com/t1.jpg,https://images.com/t2.jpg,https://images.com/t3.jpg | +34600123456 | 2024-11-17 |
| Honda | Civic | 2021 | 32000 | 18000 | Recién matriculado | https://images.com/h1.jpg,https://images.com/h2.jpg | +34600123457 | 2024-11-16 |
| Ford | Focus | 2019 | 67000 | 12000 | Muy cuidado | https://images.com/f1.jpg,https://images.com/f2.jpg,https://images.com/f3.jpg,https://images.com/f4.jpg | +34600123458 | 2024-11-15 |

## Solución de problemas

### Las imágenes no cargan
- Verifica que las URLs sean públicas (no requieran inicio de sesión)
- Asegúrate de que no tengan espacios después de las comas
- Usa HTTPS en lugar de HTTP

### Los autos no aparecen
- Verifica que la columna "Fotos" tenga al menos una URL
- Revisa que el URL del Sheet terminen en `/pub?output=csv`
- Comprueba que la variable de entorno está correctamente guardada
- Recarga la página después de cambios

### Galería de imágenes lenta
- Reduce el tamaño de las imágenes (máximo 2MB por imagen)
- Usa formatos optimizados (JPG en lugar de PNG si es posible)
- Limpia el caché del navegador

## ¿Necesitas agregar más columnas?
Si quieres agregar información adicional (color, tipo de combustible, etc.), solo agrega nuevas columnas en tu Google Sheet y el sistema las mostrará automáticamente en la descripción del auto.
