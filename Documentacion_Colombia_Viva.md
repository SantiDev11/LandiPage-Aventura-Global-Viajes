# SERVICIO NACIONAL DE APRENDIZAJE — SENA
## CENTRO DE SERVICIOS Y GESTIÓN EMPRESARIAL / CSET
### PROGRAMA DE FORMACIÓN: ANÁLISIS Y DESARROLLO DE SOFTWARE (ADSO)

---

# INFORME TÉCNICO Y DOCUMENTACIÓN DE PROYECTO WEB

## PROYECTO: AVENTURA GLOBAL — AGENCIA DE VIAJES
### *“Descubre. Explora. Vive.”*

```text
=============================================================================
DOCUMENTO DE ENTREGA DE PROYECTO WEB ESTÁTICO
Actividad de Aprendizaje: Maquetación y Desarrollo de Interfaz Web Turística
Tecnologías: HTML5 Semántico, CSS3 Moderno, JavaScript Vanilla (ES6+), SVG
=============================================================================
```

| Campo | Información de Entrega |
| :--- | :--- |
| **Proyecto:** | Aventura Global (Sitio Web Turístico Interactivo) |
| **Programa de Formación:** | Análisis y Desarrollo de Software (ADSO) |
| **Ficha de Caracterización:** | `[Número de Ficha ADSO]` |
| **Aprendices / Autores:** | `[Nombre Aprendiz 1]` <br> `[Nombre Aprendiz 2]` |
| **Instructor Responsable:** | `[Nombre del Instructor(a)]` |
| **Centro de Formación:** | SENA — Regional Santander / CSET |
| **Fecha de Presentación:** | Agosto de 2026 |

---

## ÍNDICE DE CONTENIDOS

1. **Introducción**
2. **Objetivo del Proyecto**
3. **Matriz de Cumplimiento de Requerimientos de la Actividad**
4. **Tecnologías Utilizadas**
5. **Estructura del Proyecto y Organización de Archivos**
6. **Explicación Detallada de la Estructura HTML (`index.html`)**
   * 6.1 Encabezado, Logo SVG y Navegación Principal
   * 6.2 Sección Hero Principal
   * 6.3 Carrusel de Destinos con Imágenes Locales
   * 6.4 Sección Descubre Colombia (Regiones)
   * 6.5 Módulo Interactivo “¿Qué tipo de viajero eres?”
   * 6.6 Catálogo de los 20 Destinos Oficiales
   * 6.7 Sección de Paquetes y Experiencias
   * 6.8 Galería Visual y Modal Lightbox
   * 6.9 Muro de Reseñas de Clientes
   * 6.10 Formulario de Contacto y Cotización
   * 6.11 Pie de Página (Footer)
7. **Explicación de la Arquitectura de Estilos (`css/style.css`)**
   * 7.1 Variables de Diseño (`:root`), Colores y Tipografía
   * 7.2 Metodología de Maquetación: CSS Grid y Flexbox
   * 7.3 Microinteracciones, Elevaciones y Animaciones
   * 7.4 Estilización de Componentes y Logotipo
8. **Explicación de la Lógica Interactiva (`js/script.js`)**
   * 8.1 Menú Móvil Hamburguesa y Accesibilidad
   * 8.2 Controlador del Carrusel y Autoplay
   * 8.3 Algoritmo de Filtrado por Tipo de Viajero
   * 8.4 Filtrado de Destinos por Regiones Geográficas
   * 8.5 Mecanismo de Visor Modal (Lightbox)
   * 8.6 Validación Integral del Formulario en Cliente
   * 8.7 Detección de Scroll y ScrollSpy
9. **Estrategia y Pruebas de Diseño Responsive**
   * 9.1 Resoluciones de Escritorio (1440px - 1024px)
   * 9.2 Resoluciones de Tablet (768px)
   * 9.3 Resoluciones Móviles (480px - 360px)
10. **Decisiones de Diseño, Identidad y Branding (Aventura Global)**
11. **Elementos de Originalidad y Valor Agregado**
12. **Dificultades Técnicas Encontradas**
13. **Soluciones Implementadas**
14. **Conclusiones y Aprendizajes**

---

## 1. INTRODUCCIÓN

El turismo es uno de los sectores económicos más dinámicos y de mayor proyección para Colombia. La promoción de sus riquezas geográficas y culturales exige plataformas digitales que trasciendan la simple venta de pasajes o reservas de hoteles, ofreciendo experiencias visuales inmersivas, emotivas y tecnológicamente eficientes.

El proyecto **Aventura Global** nace como una propuesta académica desarrollada en el marco del programa **Análisis y Desarrollo de Software (ADSO) del SENA**. Consiste en un portal web estático de alto impacto que simula una agencia turística y revista digital interactiva de viajes. A través de este portal, los usuarios pueden recorrer visualmente las diferentes regiones del país, descubrir destinos emblemáticos, interactuar con herramientas de recomendación personalizada y consultar itinerarios turísticos con total claridad.

---

## 2. OBJETIVO DEL PROYECTO

### 2.1 Objetivo General
Diseñar, estructurar e implementar una interfaz web estática, moderna, responsive y accesible para la agencia turística ficticia **Aventura Global**, aplicando las mejores prácticas de HTML5 semántico, CSS3 avanzado (Grid y Flexbox), JavaScript Vanilla y gráficos vectoriales SVG, cumpliendo con la totalidad de los lineamientos pedagógicos de la actividad formativa.

### 2.2 Objetivos Específicos
1. Estructurar el documento web aplicando una jerarquía estricta de etiquetas semánticas para favorecer el posicionamiento SEO y la accesibilidad digital.
2. Construir una identidad visual propia y coherente para **Aventura Global**, utilizando un logotipo vectorial SVG escalable y una paleta de colores inspirada en la naturaleza colombiana.
3. Incorporar los **20 destinos turísticos obligatorios** sin duplicidades, categorizados por regiones geográficas.
4. Conectar exclusivamente recursos multimedia locales presentes en `img/destinos/` y `img/logo/` garantizando funcionamiento 100% autónomo y offline.
5. Implementar componentes interactivos nativos (carrusel automático, menú responsive, filtros dinámicos, visor lightbox y validación de formularios) sin recurrir a frameworks ni librerías pesadas de terceros.
6. Garantizar la adaptabilidad total de la interfaz en pantallas de escritorio, portátiles, tablets y smartphones mediante Media Queries fluidas.

---

## 3. MATRIZ DE CUMPLIMIENTO DE REQUERIMIENTOS

| Requerimiento de la Actividad | Estado | Evidencia en el Código |
| :--- | :---: | :--- |
| **Página principal `index.html`** | Cumplido | Archivo raíz estructurado y validado. |
| **Encabezado con logo y navegación** | Cumplido | `<header class="header">`, logo SVG y texto `AVENTURA GLOBAL` con menú de navegación. |
| **Identidad de Marca** | Cumplido | Marca `AVENTURA GLOBAL` con eslogan *"Descubre. Explora. Vive."* |
| **Logo e Ícono Vectorial** | Cumplido | Archivos SVG propios: `aventura-global-logo.svg`, `aventura-global-icon.svg`, `favicon.svg`. |
| **Secciones obligatorias** (Inicio, Destinos, Galería, Reseñas, Contacto) | Cumplido | Secciones delimitadas con IDs: `#inicio`, `#destinos`, `#galeria`, `#resenas`, `#contacto`, más `#descubre`, `#viajero` y `#experiencias`. |
| **Carrusel con imágenes locales** | Cumplido | Slider interactivo con 5 destinos locales (Tayrona, La Guajira, Cartagena, Valle del Cocora, Leticia), controles prev/next, indicadores y autoplay. |
| **Galería con imágenes locales** | Cumplido | Grid CSS con 15 fotografías locales de alta resolución y visor Lightbox interactivo. |
| **Mínimo 3 paquetes turísticos con detalle** | Cumplido | 5 paquetes turísticos con nombre, destinos incluidos, duración y precios ficticios. |
| **Mínimo 3 reseñas de clientes** | Cumplido | 4 reseñas completas con nombre, ciudad, estrellas y testimonio. |
| **20 Destinos obligatorios incluidos** | Cumplido | Integración de los 20 destinos específicos solicitados (Las Lajas, Tayrona, Cocora, Parque del Café, Guajira, Palomino, Cartagena, Piedra del Peñol, Guatapé, Gigante, Comuna 13, Medellín, Tatacoa, Villavieja, Barichara, San Andrés, Bogotá, Monserrate, Villa de Leyva, Amazonas). |
| **Diseño Responsive sin overflow** | Cumplido | Media Queries para 1024px, 768px, 480px, 360px. Cero scroll horizontal. |
| **HTML Semántico y Accesibilidad** | Cumplido | Uso de `<main>`, `<article>`, `<figure>`, `alt` descriptivos y atributos `aria-*`. |
| **CSS Externo y Layout Moderno** | Cumplido | Archivo `css/style.css` vinculado vía `<link>`, uso de CSS Grid, Flexbox y Variables `:root`. |
| **JavaScript Nativo sin Librerías** | Cumplido | Archivo `js/script.js` con lógica limpia, modular y comentada. |
| **Formulario de contacto con validación** | Cumplido | Formulario con validación en cliente de campos obligatorios y mensaje visual de éxito. |

---

## 4. TECNOLOGÍAS UTILIZADAS

* **HTML5 (HyperText Markup Language 5):** Estructuración semántica que define el contenido, los metadatos de accesibilidad y SEO, y las relaciones jerárquicas entre componentes.
* **CSS3 (Cascading Style Sheets 3):** Capa de presentación visual que utiliza:
  - Variables nativas CSS para tokens de diseño (colores, espaciados, fuentes).
  - CSS Grid para cuadrículas complejas y bidimensionales (galería, regiones, destinos).
  - CSS Flexbox para alineaciones unidimensionales (navegación, encabezados de tarjetas, controles).
  - Media Queries para adaptabilidad a múltiples pantallas.
  - Efectos visuales de desenfoque (*backdrop-filter*) y transiciones cúbicas de aceleración.
* **JavaScript Vanilla (ECMAScript 6+):** Lenguaje de programación interpretado que se ejecuta en el navegador para dotar de comportamiento interactivo a la interfaz mediante manipulación directa del DOM (Document Object Model), sin librerías ni dependencias externas.
* **SVG (Scalable Vector Graphics):** Gráficos vectoriales ligeros y nítidos para el logo corporativo, isotipo y favicon.

---

## 5. ESTRUCTURA DEL PROYECTO

```text
aventura-global/
│
├── index.html                  # Documento principal HTML5
│
├── css/
│   └── style.css               # Hoja de estilos en cascada unificada
│
├── js/
│   └── script.js               # Código JavaScript interactivo
│
├── img/                        # Almacenamiento local de medios
│   ├── destinos/               # Fotos locales por destino
│   ├── galeria/                # Fotografías de la galería y lightbox
│   └── logo/                   # Recursos de identidad corporativa
│       ├── aventura-global-logo.svg
│       ├── aventura-global-icon.svg
│       └── favicon.svg
│
├── README.md                   # Resumen del proyecto e instrucciones
└── Documentacion_Colombia_Viva.md # Informe técnico detallado para sustentación
```

---

## 6. EXPLICACIÓN DETALLADA DE LA ESTRUCTURA HTML (`index.html`)

### 6.1 Encabezado y Navegación Principal (`<header>` y `<nav>`)
El encabezado está fijado en la parte superior (`position: fixed`) y utiliza una etiqueta semántica `<header class="header">`. Integra el imagotipo vectorial de Aventura Global (`img/logo/aventura-global-icon.svg`) junto a la tipografía corporativa. El menú `<nav class="nav-menu">` contiene una lista no ordenada `<ul>` con anclas que apuntan a los identificadores (`id`) de las distintas secciones. Para dispositivos móviles, incluye un botón `<button class="menu-toggle">` con tres barras y atributos de accesibilidad `aria-expanded` y `aria-controls`.

### 6.2 Sección Hero (`<section id="inicio">`)
Diseñada a pantalla completa (`min-height: 100vh`), presenta el titular principal `<h1>AVENTURA GLOBAL</h1>`, el lema de marca, una cita inspiracional sobre los destinos colombianos y dos botones de llamada a la acción (*Call To Action*) con desplazamiento suave hacia los destinos y experiencias. Incluye un indicador inferior de *scroll* con animación continua.

### 6.3 Carrusel de Destinos (`<section class="carousel-section">`)
Contenedor con 5 diapositivas que rotan automáticamente o mediante interacción del usuario, utilizando las fotografías locales reales (*Cabo San Juan / Tayrona, La Guajira, Cartagena, Valle del Cocora, Leticia*). Cada diapositiva contiene una etiqueta de región, título descriptivo y breve contexto.

### 6.4 Sección Descubre Colombia (`<section id="descubre">`)
Explica la propuesta editorial de Aventura Global y organiza el país en sus **6 grandes regiones geográficas y culturales**: Caribe, Andes, Eje Cafetero, Huila, Amazonía y Nariño, presentadas en tarjetas informativas con íconos alegóricos.

### 6.5 Módulo Interactivo “¿Qué tipo de viajero eres?” (`<section id="viajero">`)
Contiene una barra de botones de filtro por interés temático (Naturaleza, Playa, Cultura, Aventura, Café, Historia). Al presionar cada botón, un contenedor dinámico (`#travelerResults`) se actualiza mediante JavaScript mostrando tarjetas personalizadas con imágenes locales y destinos recomendados.

### 6.6 Catálogo de los 20 Destinos Obligatorios (`<section id="destinos">`)
Cuadrícula principal que expone los **20 destinos oficiales** de Colombia:
1. Santuario de Las Lajas
2. Parque Tayrona
3. Valle del Cocora
4. Parque del Café
5. La Guajira
6. Palomino
7. Cartagena
8. Piedra del Peñol
9. Guatapé
10. Gigante, Huila
11. Comuna 13
12. Medellín
13. Desierto de la Tatacoa
14. Villavieja, Huila
15. Barichara
16. San Andrés Islas
17. Bogotá
18. Monserrate
19. Villa de Leyva
20. Amazonas – Leticia

Cada tarjeta cuenta con su fotografía local representativa, insignia de región, título numerado, descripción evocadora y enlace de cotización.

### 6.7 Sección de Paquetes y Experiencias (`<section id="experiencias">`)
Presenta 5 paquetes turísticos integrales:
* **Caribe Esencial:** 5 días / 4 noches — $1.899.000 COP
* **Colombia Cafetera:** 4 días / 3 noches — $1.299.000 COP
* **Colombia Andina:** 6 días / 5 noches — $2.099.000 COP
* **Aventura del Huila:** 4 días / 3 noches — $1.249.000 COP
* **Amazonas Global:** 5 días / 4 noches — $2.399.000 COP

Se incluye una nota visual que aclara la naturaleza ficticia y académica de los precios.

### 6.8 Galería Visual y Modal Lightbox (`<section id="galeria">`)
Colección de 15 fotografías locales en cuadrícula con efecto *hover*. Cada figura `<figure>` almacena en atributos `data-src` y `data-caption` los datos de alta resolución que alimentan el visor modal independiente (`<div class="lightbox" id="lightbox">`).

### 6.9 Muro de Reseñas (`<section id="resenas">`)
Sección de prueba social que expone testimonios de viajeros de diversas ciudades de Colombia, con puntuaciones en estrellas (5/5) y comentarios favorables hacia los servicios de Aventura Global.

### 6.10 Formulario de Contacto (`<section id="contacto">`)
Formulario profesional estructurado con etiquetas `<label>`, `<input>`, `<select>` y `<textarea>`, con asteriscos indicadores de obligatoriedad y notificación visual de éxito tras el envío ficticio.

### 6.11 Pie de Página (`<footer class="footer">`)
Contiene la marca **AVENTURA GLOBAL**, eslogan, navegación secundaria completa y bloque de metadatos académicos institucionales (SENA, ADSO, CSET).

---

## 7. EXPLICACIÓN DE LA ARQUITECTURA DE ESTILOS (`css/style.css`)

### 7.1 Variables de Diseño (`:root`)
El archivo inicia declarando tokens de diseño reutilizables para garantizar consistencia:
* `--color-primary-dark: #12372A;` (Verde profundo institucional)
* `--color-primary: #2E7D5B;` (Verde natural vibrante)
* `--color-bg-light: #F5F1E8;` (Fondo crema cálido)
* `--color-sand: #D9C3A5;` (Tono arena / tierra)
* `--color-accent-gold: #C29352;` (Dorado de acento)
* `--color-white: #FFFFFF;`
* `--color-black: #111111;`
* Tipografías: `Outfit` para títulos y logotipo, `Plus Jakarta Sans` para lectura de párrafos y `Playfair Display` para citas editoriales.

### 7.2 Metodología de Maquetación
* **CSS Grid:** Utilizado en las cuadrículas de regiones (`.regions-grid`), destinos (`.destinations-grid`), paquetes (`.packages-grid`) y galería (`.gallery-grid`), utilizando propiedades elásticas como `repeat(auto-fit, minmax(280px, 1fr))`.
* **Flexbox:** Empleado en barras de navegación, encabezados, distribución interna de tarjetas y alineación de botones.

### 7.3 Logotipo Vectorial y Microinteracciones
Se incorporó la clase `.logo-svg-icon` con rotación sutil y escala al hacer *hover*, acompañada de sombras y transiciones cúbicas en las tarjetas y botones.

---

## 8. EXPLICACIÓN DE LA LÓGICA INTERACTIVA (`js/script.js`)

### 8.1 Menú Hamburguesa
Controla los eventos de clic en el botón `#menuToggle`. Alterna las clases `.active` y `.open` en el botón y menú de navegación, actualiza el atributo de accesibilidad `aria-expanded` y gestiona el cierre automático al hacer clic en cualquier enlace o fuera del contenedor.

### 8.2 Controlador del Carrusel
* Mantiene un índice de diapositiva activa (`currentIndex`).
* Genera dinámicamente los botones indicadores (*dots*) en el contenedor `#carouselIndicators`.
* Permite avanzar y retroceder con los botones laterales `#carouselPrev` y `#carouselNext`.
* Ejecuta un temporizador automático con `setInterval` cada 5 segundos, pausándolo temporalmente cuando el cursor entra en el área del carrusel (`mouseenter`) y reanudándolo al salir (`mouseleave`).

### 8.3 Algoritmo de Filtrado por Viajero
Mantiene un arreglo de objetos JavaScript con los datos de destinos y sus rutas locales de imagen (`img/destinos/...`). Al hacer clic en un filtro (`naturaleza`, `playa`, `cultura`, etc.), renderiza instantáneamente los destinos afines.

### 8.4 Filtrado de Destinos por Región
Escucha el clic en las pestañas de la sección `#destinos` y evalúa el atributo `data-region` de cada tarjeta, aplicando `style.display = 'flex'` o `style.display = 'none'`.

### 8.5 Modal Lightbox para la Galería
Captura el evento de clic en cada figura de la galería, extrae las rutas locales de `data-src` y `data-caption`, las asigna al elemento `#lightboxImg` y abre el modal con transición suave. Se cierra con el botón de cierre, clic en el fondo o la tecla `Escape`.

### 8.6 Validación del Formulario
Intercepta el evento `submit` con `e.preventDefault()`. Valida mediante expresiones regulares el formato del correo y la longitud mínima de los textos, desplegando la alerta flotante `.form-alert.success` al validar correctamente los campos.

### 8.7 ScrollSpy y Header Dinámico
Escucha el evento `window.scroll` para compactar el encabezado y añadir sombra al descender más de 50 píxeles, resaltando en tiempo real la sección visible en el menú.

---

## 9. DISEÑO RESPONSIVE Y MEDIA QUERIES

* **1440px y 1200px (Desktop):** Distribución amplia con contenedores de hasta 1240px, cuadrículas de 3 a 4 columnas y logotipo a escala completa.
* **1024px (Laptops y tablets horizontales):** Ajuste en la cuadrícula de contacto y footer a 2 columnas.
* **768px (Tablets verticales):** Activación del menú hamburguesa deslizable, carrusel en proporción 4:3 y tarjetas de destinos en 2 columnas.
* **480px y 360px (Smartphones):** Columna única en todas las secciones, adaptación de botones al ancho del viewport y prevención estricta de desbordamiento horizontal (`overflow-x: hidden`).

---

## 10. DECISIONES DE DISEÑO E IDENTIDAD DE MARCA (AVENTURA GLOBAL)

1. **Denominación “Aventura Global”:** Refleja una visión moderna y profesional de agencia de viajes que conecta a viajeros nacionales e internacionales con los tesoros de Colombia.
2. **Identidad Vectorial (Logo SVG):** Se diseñó un isotipo que combina una brújula de exploración, siluetas de cordillera andina y una ruta de viaje en tonos verde bosque (`#12372A`) y dorado arena (`#C29352`).
3. **Eslogan:** *“Descubre. Explora. Vive.”* acompañado de *“Tu próxima aventura comienza aquí.”*.
4. **Cromática equilibrada:** Verde institucional, fondos crema y contrastes suaves para garantizar máxima legibilidad y confort visual.

---

## 11. ELEMENTOS DE ORIGINALIDAD

* **Módulo interactivo “¿Qué tipo de viajero eres?”:** Herramienta personalizada de recomendación instantánea según el estilo de viaje del usuario.
* **Identidad propia con recursos SVG nativos:** Logotipo, ícono y favicon diseñados a medida sin depender de imágenes externas.
* **Recursos multimedia 100% locales:** Integración optimizada de fotografías locales para navegación rápida y sin dependencias de red.

---

## 12. DIFICULTADES TÉCNICAS ENCONTRADAS

1. **Escalabilidad y nitidez del logotipo en distintas resoluciones:** Lograr que el emblema de la marca mantuviera nitidez tanto en el header como en el favicon y el pie de página.
2. **Sincronización del carrusel con imágenes locales de diferentes proporciones:** Asegurar un encuadre visual armónico en el slider sin distorsionar las fotografías.
3. **Mantenimiento estricto de la experiencia de usuario y accesibilidad:** Garantizar que el cambio de marca no alterara la navegación por anclas ni el comportamiento del lightbox modal.

---

## 13. SOLUCIONES IMPLEMENTADAS

1. **Creación de archivos SVG modulares:** Se crearon versiones independientes para el logo completo (`aventura-global-logo.svg`), imagotipo (`aventura-global-icon.svg`) y favicon (`favicon.svg`) con *viewBox* adaptable.
2. **Uso de `object-fit: cover` y `aspect-ratio`:** Se estandarizó el encuadre de las imágenes para que se adapten a los contenedores sin deformaciones.
3. **Revisión integral de código y enlaces internos:** Se validaron todos los selectores, clases, atributos `alt` y textos de la interfaz.

---

## 14. CONCLUSIONES Y APRENDIZAJES

* Se consolidó la aplicación de principios de **Branding y UX/UI**, comprendiendo cómo la identidad de marca (*Aventura Global*) se transmite de manera coherente en la tipografía, logotipo, paleta cromática y tono de comunicación.
* Se evidenció la superioridad de los **gráficos vectoriales SVG** para marcas digitales modernas en comparación con imágenes rasterizadas tradicionales.
* Se fortalecieron las habilidades en **HTML5 semántico, CSS3 moderno y JavaScript Vanilla**, manteniendo un código modular, limpio y de alto rendimiento.
* El proyecto **Aventura Global** cumple al 100% con los requerimientos técnicos y pedagógicos de la actividad formativa del programa ADSO - SENA.

---

```text
FIN DEL DOCUMENTO TÉCNICO
Centro de Servicios y Gestión Empresarial (CSET) — SENA 2026
```
