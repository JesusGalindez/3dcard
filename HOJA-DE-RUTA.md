# 🃏 Hoja de Ruta — Cartas Iridiscentes

## 📋 Cómo agregar nuevas cartas manualmente

### Paso 1: Preparar la imagen
- Coloca la imagen en la carpeta `Cards/`
- **Renombrar sin espacios** (usa guiones): `mi-carta.jpeg` ✅ | `mi carta.jpeg` ❌
- Formatos soportados: `.png`, `.jpeg`, `.jpg`, `.webp`

### Paso 2: Subir imagen a Supabase Storage
1. Ve a [Storage > cards](https://supabase.com/dashboard/project/jidkpgtwlccbidzxyouz/storage/buckets/cards)
2. Click **"Upload file"**
3. Selecciona tu imagen
4. La URL pública será:
   ```
   https://jidkpgtwlccbidzxyouz.supabase.co/storage/v1/object/public/cards/NOMBRE-ARCHIVO.jpeg
   ```

### Paso 3: Insertar en la base de datos
1. Ve al [SQL Editor](https://supabase.com/dashboard/project/jidkpgtwlccbidzxyouz/sql/new)
2. Ejecuta este SQL (modifica los valores):

```sql
-- Carta estándar (2 colores)
INSERT INTO cards (name, image_url, color1, color2, card_type, hp, description)
VALUES (
  'Nombre de la Carta',
  'https://jidkpgtwlccbidzxyouz.supabase.co/storage/v1/object/public/cards/NOMBRE-ARCHIVO.jpeg',
  '#color1',    -- Color primario del brillo (ej: #fac, #00d4ff)
  '#color2',    -- Color secundario del brillo (ej: #ddccaa, #ff00e6)
  'standard',   -- Tipo: 'standard' (2 colores) o 'rainbow' (5 colores)
  200,          -- HP de la carta
  'Descripción de la carta'
);

-- Carta rainbow (5 colores, efecto arcoíris)
INSERT INTO cards (name, image_url, color1, color2, color3, color4, color5, card_type, hp, description)
VALUES (
  'Nombre Rainbow',
  'https://jidkpgtwlccbidzxyouz.supabase.co/storage/v1/object/public/cards/NOMBRE-ARCHIVO.jpeg',
  '#color1',
  '#color2',
  '#color3',
  '#color4',
  '#color5',
  'rainbow',
  180,
  'Descripción de la carta rainbow'
);
```

### Paso 4: Verificar
- Recarga `http://localhost:8888` (o tu URL cuando esté en línea)
- La nueva carta aparece automáticamente con efecto holográfico

---

## 🎨 Guía de colores por tipo

| Tipo de carta    | color1    | color2    | Efecto           |
|-----------------|-----------|-----------|------------------|
| Fuego           | `#fac`    | `#ddccaa` | Rosa/dorado      |
| Agua            | `#00d4ff` | `#0066ff` | Cyan/azul        |
| Rayo            | `#ffd700` | `#00d4ff` | Dorado/cyan      |
| Psíquico        | `#efb2fb` | `#acc6f8` | Violeta/celeste  |
| Futurista       | `#00d4ff` | `#ff00e6` | Cyan/magenta     |
| Oscuro          | `#4b0082` | `#9400d3` | Índigo/violeta   |

---

## 🚀 Roadmap para poner en línea

### Fase 1: Local (✅ COMPLETADA)
- [x] Proyecto HTML/CSS/JS con efecto holográfico
- [x] Supabase conectado (Storage + Database)
- [x] 6 cartas funcionando
- [x] Servidor local (`python3 -m http.server 8888`)

### Fase 2: Deploy estático
Opciones para subir la web:

#### Opción A: Vercel (recomendada, gratis)
```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Desde la carpeta del proyecto
cd "Pokemon cartas"
vercel

# 3. Seguir instrucciones — te dará una URL como:
# https://pokemon-cartas.vercel.app
```

#### Opción B: Netlify (gratis)
```bash
# 1. Instalar Netlify CLI
npm i -g netlify-cli

# 2. Deploy
cd "Pokemon cartas"
netlify deploy --prod --dir .
```

#### Opción C: GitHub Pages (gratis)
1. Crear repo en GitHub
2. Subir los archivos (index.html, styles.css, script.js, supabase.js)
3. Settings > Pages > Source: main branch
4. URL: `https://tu-usuario.github.io/pokemon-cartas/`

### Fase 3: Dominio personalizado (opcional)
- Comprar dominio (Namecheap, Google Domains, etc.)
- Conectar a Vercel/Netlify/GitHub Pages
- Configurar HTTPS automático

### Fase 4: Panel de administración (futuro)
- [ ] Formulario web para agregar cartas sin usar SQL
- [ ] Upload de imágenes desde el navegador
- [ ] Editar/eliminar cartas
- [ ] Autenticación con Supabase Auth

---

## 🗂️ Estructura del proyecto

```
Pokemon cartas/
├── index.html          # Página principal
├── styles.css          # Estilos + efecto holográfico
├── script.js           # Efecto 3D mouse tracking
├── supabase.js         # Conexión a Supabase
├── key.txt             # Anon key (⚠️ NO subir a GitHub)
├── .env                # Variables de entorno
├── Cards/              # Imágenes locales
│   ├── Charizard.png
│   ├── corazon-future.jpeg
│   ├── corazon-poke.jpeg
│   ├── neurona-espanol.jpeg
│   ├── neurona-ingles.jpeg
│   └── vital.jpeg
├── supabase-setup.sql          # SQL inicial (tabla + datos)
├── supabase-storage.sql        # SQL para storage bucket
├── supabase-update-urls.sql    # SQL actualizar URLs
└── HOJA-DE-RUTA.md             # Este archivo
```

## ⚠️ Importante antes de deploy
- **NO subir `key.txt` ni `.env`** a GitHub (crear `.gitignore`)
- La anon key en `supabase.js` es pública (es seguro, RLS protege los datos)
- Las imágenes se sirven desde Supabase Storage (no necesitas la carpeta `Cards/` en producción)
