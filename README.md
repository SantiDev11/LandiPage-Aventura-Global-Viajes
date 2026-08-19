# AVENTURA GLOBAL — Agencia de Viajes

> **“Descubre. Explora. Vive.”**
> *Tu próxima aventura comienza aquí.*

Sitio web estático de una agencia de viajes ficticia desarrollada para promocionar destinos turísticos de Colombia, en el marco del programa de formación profesional ADSO - SENA.

---

## 1. Descripción del Proyecto

**Aventura Global** es un sitio web institucional y comercial de carácter ficticio y académico, concebido con una estética editorial moderna e interactiva. El objetivo central es transformar la navegación tradicional de una agencia en una experiencia inmersiva que transmita la biodiversidad, riqueza cultural, histórica y gastronómica de Colombia a través de sus distintas regiones geográficas y una colección curada de 20 destinos emblemáticos.

---

## 2. Tecnologías Utilizadas

* **HTML5 Semántico:** Estructuración limpia utilizando `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`, con jerarquía estricta de encabezados y atributos de accesibilidad (`aria-*`, `alt`).
* **CSS3 Moderno:** Maquetación con **CSS Grid** y **Flexbox**, variables personalizadas (`:root`), paleta cromática basada en tonos naturales colombianos, tipografías modernas de Google Fonts y diseño responsive adaptable mediante **Media Queries**.
* **JavaScript Vanilla (ES6+):** Programación nativa sin dependencias ni librerías externas para la interactividad del carrusel, menú móvil, filtros por estilo de viajero, lightbox modal y validación de formularios.
* **Vector Graphics (SVG):** Logotipo principal, imagotipo y favicon vectoriales diseñados a medida para máxima fidelidad y rendimiento.

---

## 3. Estructura del Directorio

```text
aventura-global/
│
├── index.html                  # Archivo principal de la aplicación web
│
├── css/
│   └── style.css               # Hoja de estilos principal, responsive y animaciones
│
├── js/
│   └── script.js               # Lógica interactiva nativa (carrusel, filtros, lightbox, formulario)
│
├── img/                        # Estructura organizada para recursos multimedia
│   ├── destinos/               # Fotografías locales de destinos turísticos
│   ├── galeria/                # Imágenes para la galería fotográfica
│   └── logo/                   # Recursos visuales de identidad (SVG)
│       ├── aventura-global-logo.svg
│       ├── aventura-global-icon.svg
│       └── favicon.svg
│
├── README.md                   # Documentación rápida y guía del repositorio
└── Documentacion_Tecnica.md    # Documento técnico y pedagógico completo para entrega académica
```

---

## 4. Funcionalidades Principales

1. **Header Fijo con Logo SVG y Menú Hamburguesa:** Navegación fluida por anclas internas con indicador de sección activa (*ScrollSpy*) y menú desplegable animado para dispositivos móviles.
2. **Hero Principal Inmersivo:** Impacto visual con titular `AVENTURA GLOBAL`, eslogan de marca, botones de llamada a la acción (*CTA*) e indicador animado de desplazamiento.
3. **Carrusel Fotográfico Automatizado:** Slider interactivo con 5 destinos emblemáticos, controles anterior/siguiente, indicadores circulares (*dots*) y pausa inteligente al colocar el cursor.
4. **Módulo de Regiones y 20 Destinos Oficiales:** Catálogo completo organizado con tarjetas visuales que detallan ubicación, categoría y descripción de los 20 destinos de Colombia exigidos por la actividad.
5. **Módulo Interactivo “¿Qué tipo de viajero eres?”:** Sistema de filtrado dinámico con JavaScript para sugerir destinos según el estilo del visitante (Naturaleza, Playa, Cultura, Aventura, Café, Historia).
6. **Catálogo de Experiencias y Paquetes:** 5 paquetes turísticos prediseñados con duración, destinos incluidos y precios referenciales transparentes.
7. **Galería Fotográfica con Lightbox Modal:** Cuadrícula de fotografías locales que al hacer clic se despliegan a pantalla completa con visor accesible.
8. **Muro de Reseñas de Clientes:** Testimonios ficticios con valoraciones de 5 estrellas y procedencia de los viajeros.
9. **Formulario de Cotización con Validación:** Validación en tiempo real de campos obligatorios (nombre, email válido, destino, mensaje) y notificación visual de éxito sin recargar la página.
10. **Diseño 100% Responsive:** Experiencia fluida adaptada a resoluciones desde teléfonos de 360px hasta monitores de escritorio de 1440px sin desbordamiento horizontal.

---

## 5. Instrucciones de Instalación y Uso

Este es un proyecto estático puro, por lo que **no requiere instalación de servidores, bases de datos ni gestores de paquetes como npm**.

1. Descargue o clone los archivos del repositorio en su equipo.
2. Haga doble clic en el archivo `index.html` o ábralo con cualquier navegador moderno (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).
3. Para fines de desarrollo y visualización en tiempo real, puede utilizar extensiones como *Live Server* en Visual Studio Code.

---

## 6. Información del Autor / Equipo de Trabajo

* **Programa:** Análisis y Desarrollo de Software (ADSO)
* **Institución:** Servicio Nacional de Aprendizaje (SENA) — Regional CSET
* **Ficha:** `[Número de Ficha ADSO]`
* **Integrantes / Aprendices:**
  - `[Nombre del Estudiante 1]`
  - `[Nombre del Estudiante 2]`
* **Instructor / Evaluador:** `[Nombre del Instructor]`
* **Año:** 2026

---

> *Nota: Este sitio web forma parte de una actividad académica de formación profesional. Las marcas, precios y servicios descritos son netamente ficticios.*
