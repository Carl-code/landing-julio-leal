# 🚀 Guía Rápida de Personalización

## 1️⃣ Cambiar Número de WhatsApp (OBLIGATORIO)

Busca y reemplaza `5215512345678` por tu número en estos archivos:

### Archivo 1: `src/components/WhatsAppButton.jsx`
```jsx
const WhatsAppButton = ({ phoneNumber = "TU_NUMERO_AQUI" })
```

### Archivo 2: `src/sections/Hero.jsx`
```jsx
const whatsappUrl = "https://wa.me/TU_NUMERO_AQUI?text=...";
```

### Archivo 3: `src/sections/Contact.jsx`
```jsx
const whatsappUrl = "https://wa.me/TU_NUMERO_AQUI?text=...";
```

### Archivo 4: `src/App.jsx`
```jsx
<WhatsAppButton phoneNumber="TU_NUMERO_AQUI" />
```

**Formato del número:**
- Sin espacios, guiones ni paréntesis
- Con código de país (sin +)
- Ejemplo México: `5215512345678`
- Ejemplo España: `34612345678`

---

## 2️⃣ Cambiar Foto del Terapeuta

### Opción A: Usar tu propia foto

1. Guarda tu foto en `src/assets/` (por ejemplo: `therapist.jpg`)
2. Abre `src/sections/Hero.jsx`
3. Agrega al inicio del archivo:
   ```jsx
   import therapistImage from '../assets/therapist.jpg';
   ```
4. Cambia la línea 84:
   ```jsx
   <img
     src={therapistImage}
     alt="Julio Leal Coach"
   />
   ```

### Opción B: Usar otra URL

En `src/sections/Hero.jsx` línea 84, cambia la URL:
```jsx
<img
  src="https://tu-imagen.com/foto.jpg"
  alt="Julio Leal Coach"
/>
```

---

## 3️⃣ Agregar Videos de YouTube

1. Abre `src/sections/Videos.jsx`
2. Encuentra el array `videos` (línea 7)
3. Reemplaza los IDs de ejemplo:

```jsx
const videos = [
  {
    id: "ABC123XYZ",  // ← ID de tu video de YouTube
    title: "Testimonio Real",
    description: "Descripción del video"
  },
  // Agregar más videos...
];
```

**Cómo obtener el ID:**
- URL de YouTube: `https://www.youtube.com/watch?v=ABC123XYZ`
- El ID es: `ABC123XYZ`

---

## 4️⃣ Cambiar Email

1. Abre `src/sections/Contact.jsx`
2. Línea 55, cambia:
   ```jsx
   <a href="mailto:tu_email@example.com">
     tu_email@example.com
   </a>
   ```

3. También en `src/components/Footer.jsx` línea 42

---

## 5️⃣ Personalizar Servicios

Abre `src/sections/Services.jsx` y edita el array `services`:

```jsx
const services = [
  {
    title: "Tu Servicio 1",
    description: "Descripción de tu servicio",
    benefits: [
      "Beneficio 1",
      "Beneficio 2",
      "Beneficio 3",
      "Beneficio 4"
    ]
  },
  // Agregar más servicios...
];
```

---

## 6️⃣ Cambiar Horarios

En `src/sections/Contact.jsx` línea 68:

```jsx
<div className="text-teal-100">
  Lunes a Viernes: 9:00 - 20:00<br />
  Sábados: 10:00 - 18:00
</div>
```

---

## 7️⃣ Modificar Testimonios de Texto

En `src/sections/Videos.jsx` líneas 49-95:

```jsx
<p className="text-gray-700 italic mb-4">
  "Tu testimonio aquí"
</p>
<p className="font-semibold text-gray-900">- Nombre del Cliente</p>
```

---

## 8️⃣ Cambiar Estadísticas del Hero

En `src/sections/Hero.jsx` líneas 59-75:

```jsx
<div className="text-3xl md:text-4xl font-bold text-teal-700">80%+</div>
<div className="text-sm text-gray-600 mt-1">Tu estadística</div>
```

---

## ✅ Checklist de Personalización

Antes de publicar, asegúrate de:

- [ ] Cambiar número de WhatsApp en los 4 archivos
- [ ] Reemplazar foto del terapeuta
- [ ] Agregar videos reales de YouTube
- [ ] Actualizar email de contacto
- [ ] Personalizar los 3 servicios
- [ ] Modificar horarios de atención
- [ ] Cambiar testimonios de texto
- [ ] Actualizar estadísticas
- [ ] Probar todos los enlaces de WhatsApp
- [ ] Probar en móvil y desktop

---

## 🆘 ¿Problemas?

### El botón de WhatsApp no funciona
- Verifica que el número esté en formato correcto (sin espacios)
- Asegúrate de incluir el código de país

### Los videos no se ven
- Verifica que los IDs de YouTube sean correctos
- Asegura que los videos sean públicos

### La foto no aparece
- Verifica la ruta del archivo
- Asegura que el formato sea JPG, PNG o WebP

---

## 📝 Comandos Básicos

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev

# Crear build de producción
npm run build

# Vista previa de build
npm run preview
```

---

¡Listo! Con estos pasos tu landing page estará personalizada y lista para usar. 🎉
