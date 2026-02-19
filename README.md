# 🎯 UOratoria - Landing Page Profesional

Una landing page premium y responsiva para **UOratoria - Universidad de la Oratoria**, diseñada con tecnologías modernas y mejores prácticas.

## ✨ Características Principales

### 🎨 Diseño & Estética
- **Fondo azul oscuro elegante** con overlay oscuro profesional
- **Imágenes de fondo opacadas** en múltiples secciones
- **Colores corporativos**: Azul oscuro (#0b1c2d) + Verde pantanoso (#1f3d2b)
- **Diseño minimalista y limpio** tipo SaaS
- **100% Responsive** (Mobile, Tablet, Desktop)

### 🚀 Funcionalidades Avanzadas

#### Animaciones Premium
- ✅ **AOS (Animate On Scroll)** - Animaciones suaves al hacer scroll
- ✅ **Swiper Carousel** - Carrusel profesional de eventos
- ✅ **Ripple Effect** - Efecto onda en botones
- ✅ **Efectos Hover Premium** - Transformaciones elegantes

#### Captura de Leads
- 📝 **Formulario de Contacto** con validación
- 🔗 **Integración WhatsApp** automática
- 🔥 **Firebase Ready** - Preparado para capturar datos
- ✉️ **Campos personalizados**: Nombre, Email, Teléfono

#### Secciones Optimizadas
1. **Hero Section** - Impacto visual máximo con logo opacado
2. **¿Qué lograrás?** - Beneficios principales
3. **¿Qué es UOratoria?** - Descripción del programa
4. **Beneficios** - Por qué elegir UOratoria
5. **Las clases incluyen** - 6 componentes numerados
6. **Para ti si...** - 8 razones personales
7. **Momentos Transformadores** - Carrusel de eventos
8. **Bootcamps Anteriores** - Galería de eventos pasados
9. **Contacto/Lead Capture** - Formulario + WhatsApp

## 📁 Estructura de Archivos

```
UOratoria/
├── index.html          # Estructura HTML completa
├── styles.css          # Estilos profesionales
├── script.js           # Interactividad y animaciones
├── imagenes/           # Carpeta de imágenes
│   ├── logo.jpeg       # Logo del hero
│   ├── logros.jpeg     # Fondo sección logros
│   ├── info.jpeg       # Fondo sección información
│   ├── beneficios.jpeg # Fondo sección beneficios
│   ├── clases.jpeg     # Fondo sección clases
│   ├── para-ti.jpeg    # Fondo sección "para ti"
│   ├── bootcamps-bg.jpeg # Fondo sección bootcamps
│   ├── evento1.jpeg    # Imagen carrusel evento 1
│   ├── evento2.jpeg    # Imagen carrusel evento 2
│   ├── evento3.jpeg    # Imagen carrusel evento 3
│   ├── evento4.jpeg    # Imagen carrusel evento 4
│   ├── bootcamp1.jpeg  # Imagen bootcamp 1
│   ├── bootcamp2.jpeg  # Imagen bootcamp 2
│   ├── bootcamp3.jpeg  # Imagen bootcamp 3
│   └── bootcamp4.jpeg  # Imagen bootcamp 4
└── README.md           # Este archivo
```

## 🔧 Configuración Necesaria

### 1. **Actualizar Número de WhatsApp**
Busca todos los enlaces `https://wa.me/507XXXXXXXX` y reemplaza con tu número real:

```javascript
// En index.html y script.js
https://wa.me/507XXXXXXXX  →  https://wa.me/507TUTELEFONO
```

**Formato**: `507` (código de Panamá) + 8 dígitos (sin guiones)

### 2. **Agregar Imágenes Necesarias**

Coloca las siguientes imágenes en la carpeta `imagenes/`:

#### Fondos de Secciones (Recomendado: 1920x1080px)
- `logo.jpeg` - Logo principal
- `logros.jpeg` - Fondo "¿Qué lograrás?"
- `info.jpeg` - Fondo "¿Qué es UOratoria?"
- `beneficios.jpeg` - Fondo "Beneficios"
- `clases.jpeg` - Fondo "Las clases incluyen"
- `para-ti.jpeg` - Fondo "Para ti si..."
- `bootcamps-bg.jpeg` - Fondo "Bootcamps Anteriores"

#### Carrusel de Eventos (Recomendado: 1200x600px)
- `evento1.jpeg` - Evento 1
- `evento2.jpeg` - Evento 2
- `evento3.jpeg` - Evento 3
- `evento4.jpeg` - Evento 4

#### Galería de Bootcamps (Recomendado: 400x350px)
- `bootcamp1.jpeg` - Bootcamp 1
- `bootcamp2.jpeg` - Bootcamp 2
- `bootcamp3.jpeg` - Bootcamp 3
- `bootcamp4.jpeg` - Bootcamp 4

### 3. **Configurar Firebase (Opcional)**

Si deseas capturar leads en la base de datos:

**En `script.js`, actualiza la configuración:**

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
```

Luego descomenta el código de guardado en la función `leadForm` (alrededor de línea 120):

```javascript
// Descomenta esta sección para usar Firebase
try {
    await db.collection('leads').add({
        nombre: nombre,
        email: email,
        telefono: telefono,
        date: new Date(),
        source: 'landing-page'
    });
    // ... resto del código
} catch (error) {
    console.error('Error al guardar lead:', error);
}
```

## 🎯 Flujo de Captura de Leads

1. **Usuario completa formulario** (Nombre, Email, Teléfono)
2. **Validación básica** de campos
3. **Guardado en Firebase** (opcional)
4. **Redirección a WhatsApp** automática
5. **Mensaje preescrito** con información del usuario

## 📱 Funcionalidades Responsivas

- ✅ Header fijo con menú hamburguesa en móvil
- ✅ Carrusel optimizado para todas las resoluciones
- ✅ Formularios adaptables
- ✅ Textos escalables
- ✅ Imágenes optimizadas
- ✅ Botones táctiles (mobile-friendly)

## 🔗 Enlaces y Librerías Externas

### CDN Utilizados
- **AOS** - `https://unpkg.com/aos@next/dist/aos.js`
- **Swiper** - `https://cdn.jsdelivr.net/npm/swiper@11/`
- **Firebase** - `https://www.gstatic.com/firebasejs/10.7.0/`

Estos están incluidos automáticamente en el HTML.

## 🎨 Colores Corporativos

```css
--primary-blue: #0b1c2d       /* Azul oscuro principal */
--secondary-blue: #1a3a52     /* Azul secundario */
--light-blue: #2d5a7a         /* Azul claro */
--accent-green: #1f3d2b       /* Verde pantanoso */
--light-green: #2d5a47        /* Verde claro */
```

## 🚀 Cómo Usar

1. **Descarga o clona** el proyecto
2. **Actualiza los números de WhatsApp** en todos los archivos
3. **Agrega tus imágenes** en la carpeta `imagenes/`
4. **Configura Firebase** si deseas (opcional)
5. **Abre `index.html`** en tu navegador
6. **Publica** en tu servidor web

## 📊 SEO y Optimización

- ✅ Meta tags completos
- ✅ Estructura HTML semántica
- ✅ Imágenes optimizadas
- ✅ Lazy loading ready
- ✅ Velocidad optimizada
- ✅ Mobile-first design

## 🔐 Seguridad

- No se almacenan datos localmente sin consentimiento
- Firebase tiene autenticación requerida
- Validación de formularios lado cliente
- HTTPS recomendado para producción

## 📞 Contacto y Soporte

Si tienes dudas sobre la configuración:
1. Verifica que los números de WhatsApp estén correctos
2. Asegúrate de que las imágenes estén en la carpeta `imagenes/`
3. Abre la consola del navegador (F12) para ver posibles errores
4. Verifica que todas las librerías CDN cargen correctamente

## 📄 Licencia

Este proyecto es totalmente personalizable para UOratoria.

---

**Última actualización**: Febrero 2026

¡Tu landing page está lista para cautivar a futuros oradores! 🎤✨
