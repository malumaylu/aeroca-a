# aerOcaña · Landing page

Landing page responsive de **aerOcaña**, una agencia de viajes de Ocaña (Norte de Santander) con 23 años de experiencia, que ofrece viajes nacionales e internacionales con salida desde Cúcuta y atención personalizada por WhatsApp.

Proyecto del examen final de **Mantenimiento y Desarrollo de Aplicaciones Web**, Ingeniería de Sistemas, Universidad Francisco de Paula Santander Ocaña.

## Integrantes

- Andrik Lobo Hernández · 0192780
- José Ángel Rodríguez · 0192817
- María Luisa Pérez Carrascal · 0192796
- Michael Santiago Cordero Moreno · 0192667

## Objetivo de la landing page

Presentar la marca aerOcaña, comunicar su propuesta de valor (experiencia, atención personalizada y salidas desde Cúcuta) y facilitar que el visitante **consulte las ofertas y contacte a un asesor**.

## Enlaces

- Sitio publicado: https://malumaylu.github.io/aeroca-a/
- Informe técnico del SDLC: [docs/Informe_SDLC_aerOcana.pdf](docs/Informe_SDLC_aerOcana.pdf)
- Diseño en Figma: "App aerOcaña" (pantallas móvil y portátil)

## Tecnologías

- HTML5 semántico, CSS3 (Flexbox, Grid, media queries, enfoque mobile first) y JavaScript puro.
- Sin frameworks ni plantillas descargadas.
- Recurso externo: fuente **Montserrat** de Google Fonts, usada porque corresponde a la tipografía del diseño en Figma.
- Git y GitHub (control de versiones) y GitHub Pages (despliegue).

## Funcionalidades implementadas

1. **Menú de navegación móvil** con apertura/cierre, cierre con `Esc` y resaltado de la sección visible.
2. **Filtro por tipo y buscador de ofertas** (Todas, Nacionales, Internacionales) con contador dinámico y mensaje cuando no hay resultados.
3. **Validación del formulario de contacto** campo por campo, con mensajes de error accesibles. El formulario no envía datos a un servidor: al validar, ofrece enviar el mensaje por WhatsApp.
4. **Diálogo de reserva** que calcula el total estimado según el número de viajeros (limitado por los cupos) y abre WhatsApp con el mensaje preparado.
5. **Preguntas frecuentes desplegables** (acordeón accesible).
6. **Tema claro/oscuro** que se recuerda entre visitas.

## Estructura del proyecto

```
aerocana/
├── index.html
├── css/styles.css
├── js/script.js
├── assets/img/logo.png
├── docs/Informe_SDLC_aerOcana.pdf
├── README.md
└── .gitignore
```

## Ejecutar localmente

No requiere instalación. Abre `index.html` en el navegador, o sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Limitaciones

- Es un sitio estático, sin backend ni base de datos.
- Las ofertas, precios, horarios y cupos son datos de ejemplo definidos en `js/script.js` (constante `OFERTAS`), tomados del diseño.
- El inicio de sesión y las secciones "Mis reservas" y "Perfil" del diseño de la app quedan fuera del alcance de la landing.

## Declaración de uso de herramientas

Se utilizó **Claude (Anthropic)**, un asistente de inteligencia artificial, como apoyo en este proyecto:

- **Lo que hizo Claude:** propuso el borrador inicial del código (HTML, CSS y JavaScript), redactó el informe del SDLC y preparó la guía para dividir el trabajo en commits.
- **Lo que hizo el equipo:** revisó el código, subió cada commit desde su propia cuenta de GitHub, publicó el sitio en GitHub Pages y realizó las pruebas en otros navegadores y en celular.
- Todos los integrantes pueden explicar el código y el funcionamiento del sitio.
