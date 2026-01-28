# Landing Page - Julio Leal Coach

Landing page profesional para servicios de terapia online especializada en trabajo con el subconsciente.

## 🌟 Características

- ✨ Diseño profesional y cálido
- 📱 100% Responsive
- 💚 Botón flotante de WhatsApp
- 🎥 Sección de videos de YouTube
- 🎨 Paleta de colores terapéutica (teal y tonos tierra)
- ⚡ Animaciones suaves
- 🚀 Build optimizado con Vite

## 📁 Estructura del Proyecto

```
therapist-landing/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navegación sticky
│   │   ├── WhatsAppButton.jsx  # Botón flotante de WhatsApp
│   │   └── Footer.jsx          # Pie de página
│   ├── sections/
│   │   ├── Hero.jsx            # Sección principal con foto
│   │   ├── About.jsx           # Características del servicio
│   │   ├── Services.jsx        # Servicios detallados
│   │   ├── Videos.jsx          # Testimonios en video
│   │   └── Contact.jsx         # Contacto y CTA
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Instalación

### Prerequisitos
- Node.js (v16 o superior)
- npm o yarn

### Pasos

1. **Extraer el proyecto:**
   ```bash
   unzip therapist-landing.zip
   cd therapist-landing
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir navegador:**
   ```
   http://localhost:3000
   ```

## 📦 Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview de build
```

## 🎨 Personalización

### 1. Información del Terapeuta

**Archivo: `src/sections/Hero.jsx`**

Cambiar:
- Nombre del terapeuta (línea 26)
- Mensaje principal (línea 34-36)
- Estadísticas (líneas 59-75)

### 2. Foto del Terapeuta

**Archivo: `src/sections/Hero.jsx`** (línea 84)

Reemplazar la URL de Unsplash con tu propia imagen:
```jsx
<img
  src="ruta/a/tu/foto.jpg"
  alt="Julio Leal Coach"
/>
```

O usar una imagen local:
1. Guarda tu foto en `src/assets/therapist.jpg`
2. Importa: `import therapistImage from '../assets/therapist.jpg'`
3. Usa: `src={therapistImage}`

### 3. Número de WhatsApp

**Actualizar en 3 lugares:**

1. **WhatsAppButton.jsx** (línea 4):
   ```jsx
   const WhatsAppButton = ({ phoneNumber = "5215512345678" })
   ```

2. **Hero.jsx** (línea 7):
   ```jsx
   const whatsappUrl = "https://wa.me/5215512345678?text=...";
   ```

3. **Contact.jsx** (línea 6):
   ```jsx
   const whatsappUrl = "https://wa.me/5215512345678?text=...";
   ```

**Formato:** `https://wa.me/[código_país][número_sin_espacios]`

Ejemplos:
- México: `5215512345678`
- España: `34612345678`
- USA: `11234567890`

### 4. Videos de YouTube

**Archivo: `src/sections/Videos.jsx`** (líneas 7-25)

Reemplazar los IDs de ejemplo con tus videos reales:

```jsx
const videos = [
  {
    id: "TU_VIDEO_ID_1",  // Copiar desde URL de YouTube
    title: "Tu Título",
    description: "Tu descripción"
  },
  // Agregar más videos...
];
```

**Cómo obtener el ID de YouTube:**
- URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- ID: `dQw4w9WgXcQ` (lo que viene después de `v=`)

### 5. Información de Contacto

**Archivo: `src/sections/Contact.jsx`**

Actualizar:
- Número de teléfono (línea 45)
- Email (línea 57)
- Horarios (líneas 70-72)

### 6. Servicios Ofrecidos

**Archivo: `src/sections/Services.jsx`** (líneas 7-42)

Personalizar los 3 servicios principales y sus beneficios.

### 7. Colores del Tema

**Archivo: `tailwind.config.js`**

Los colores están en la paleta `therapy` y `teal`. Para cambiarlos:

```javascript
colors: {
  therapy: {
    // Tonos tierra cálidos
    500: '#bfa094',  // Color principal
    // ...
  },
  teal: {
    // Tonos azul-verde
    600: '#0d9488',  // Color de acento
    // ...
  }
}
```

## 🌐 Deployment

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy carpeta dist/
```

### GitHub Pages

1. Agregar a `package.json`:
   ```json
   "homepage": "https://tuusuario.github.io/nombre-repo",
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

2. Instalar gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Deploy:
   ```bash
   npm run build
   npm run deploy
   ```

## 📱 Características del Botón de WhatsApp

- Flotante en esquina inferior derecha
- Animación de bounce para llamar la atención
- Mensaje predeterminado personalizable
- Responsive y visible en todas las pantallas

## 🎯 Secciones de la Landing

1. **Hero** - Presentación del terapeuta con foto y mensaje principal
2. **About** - 4 características destacadas del servicio
3. **Services** - 3 servicios principales con beneficios
4. **Videos** - Testimonios en video + 3 testimonios de texto
5. **Contact** - Información de contacto y CTA principal

## 🔧 Tecnologías

- **React 18** - Framework UI
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **Lucide React** - Iconos
- **Google Fonts** - Tipografías (Playfair Display + Lato)

## 📞 Soporte

Para cualquier duda sobre personalización:
1. Revisa los comentarios en el código
2. Consulta esta documentación
3. Busca en la documentación oficial de React/Tailwind

## 📄 Licencia

Este proyecto es de uso libre para fines comerciales y personales.

---

Desarrollado con ❤️ para Julio Leal Coach
