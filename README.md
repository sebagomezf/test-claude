# Hero Section con Video de Fondo

Una sección hero moderna y responsiva con video de fondo, navegación, título centrado y botones de llamada a la acción.

## 🎯 Características

- **Video de fondo a pantalla completa** con overlay oscuro para mejorar legibilidad
- **Navegación responsiva** con logo, menú y redes sociales
- **Diseño centrado** con título principal, subtítulo y botones CTA
- **Totalmente responsivo** - se adapta a móviles, tablets y desktop
- **Animaciones suaves** con fade-in en los elementos principales
- **Menú hamburguesa** para dispositivos móviles
- **Scroll suave** para navegación entre secciones

## 📁 Estructura de Archivos

```
.
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript para interactividad
├── assets/             # Carpeta para recursos multimedia
│   └── hero-video.mp4  # Video de fondo (agregar tu video aquí)
└── README.md           # Este archivo
```

## 🚀 Uso

1. **Clona o descarga** este proyecto
2. **Agrega tu video** en la carpeta `assets/` con el nombre `hero-video.mp4`
3. **Abre** `index.html` en tu navegador

### Agregando tu Video

Coloca tu video en la carpeta `assets/` y asegúrate de que esté en formato MP4. Si deseas usar otros formatos, puedes agregar más elementos `<source>` en el HTML:

```html
<video class="hero-video" autoplay muted loop playsinline>
    <source src="./assets/hero-video.mp4" type="video/mp4">
    <source src="./assets/hero-video.webm" type="video/webm">
</video>
```

### Recomendaciones para el Video

- **Resolución**: 1920x1080 (Full HD) o superior
- **Duración**: 10-30 segundos (se reproducirá en loop)
- **Peso**: Optimiza el video para web (recomendado < 5MB)
- **Formato**: MP4 (H.264) para mejor compatibilidad
- **Herramientas de compresión**:
  - [HandBrake](https://handbrake.fr/)
  - [CloudConvert](https://cloudconvert.com/mp4-converter)

## 🎨 Personalización

### Colores

Los colores principales se definen en las variables CSS en `styles.css`:

```css
:root {
    --primary-gold: #F5A623;      /* Color dorado principal */
    --secondary-gold: #FDB44B;     /* Color dorado secundario */
    --dark-overlay: rgba(0, 0, 0, 0.5);  /* Overlay oscuro */
    --text-white: #FFFFFF;         /* Color de texto */
}
```

### Textos

Modifica el contenido en `index.html`:

```html
<h1 class="hero-title">
    <span class="title-yellow">Transformando</span>
    <span class="title-white">organizaciones</span>
</h1>
<p class="hero-subtitle">Experto en aprendizaje experiencial, coaching y facilitación.</p>
```

### Navegación

Actualiza los enlaces del menú en `index.html`:

```html
<ul class="nav-menu">
    <li><a href="#areas">ÁREAS DE TRABAJO</a></li>
    <li><a href="#servicios">SERVICIOS</a></li>
    <li><a href="#sobre">SOBRE ANDRÉS</a></li>
    <li><a href="#contacto">CONTACTO</a></li>
</ul>
```

### Botones

Modifica los botones de llamada a la acción:

```html
<div class="hero-buttons">
    <a href="#comenzar" class="btn btn-primary">Comencemos</a>
    <a href="#contacto" class="btn btn-secondary">Hablar con Andrés</a>
</div>
```

### Redes Sociales

Actualiza los enlaces de redes sociales en `index.html`:

```html
<div class="social-icons">
    <a href="https://instagram.com/tu-usuario" aria-label="Instagram">
        <!-- SVG Icon -->
    </a>
    <a href="https://linkedin.com/in/tu-usuario" aria-label="LinkedIn">
        <!-- SVG Icon -->
    </a>
</div>
```

## 📱 Responsive Design

El diseño se adapta automáticamente a diferentes tamaños de pantalla:

- **Desktop** (>1024px): Navegación horizontal completa
- **Tablet** (768px - 1024px): Navegación compacta
- **Mobile** (<768px): Menú hamburguesa, botones en columna

## 🌐 Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Navegadores móviles

## 📝 Notas Importantes

1. **Autoplay de Video**: Algunos navegadores requieren que el video esté en `muted` para autoplay
2. **Rendimiento Móvil**: El script pausa automáticamente el video en dispositivos móviles para ahorrar datos
3. **Accesibilidad**: Incluye atributos `aria-label` para mejor accesibilidad
4. **SEO**: Usa etiquetas semánticas HTML5

## 🔧 Optimizaciones Incluidas

- Precarga de fuentes de Google Fonts
- Video con `playsinline` para iOS
- Lazy loading implícito para mejor rendimiento
- Transiciones CSS optimizadas con `transform`
- Media queries para diseño responsivo

## 🎓 Recursos Adicionales

- [MDN - HTML Video](https://developer.mozilla.org/es/docs/Web/HTML/Elemento/video)
- [CSS Grid Layout](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 📄 Licencia

Libre para uso personal y comercial.

---

Desarrollado como ejemplo de sección hero moderna con video de fondo.
