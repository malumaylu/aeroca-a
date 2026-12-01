/* =========================================================
   aerOcaña · Interactividad
   Funciones: 1) menú móvil, 2) filtro y buscador de ofertas,
   3) validación del formulario, 4) diálogo de reserva con total,
   5) preguntas frecuentes desplegables, 6) tema claro/oscuro.
   ========================================================= */

"use strict";

const WHATSAPP = "573155593282";

/* ---------- Datos de las ofertas (según el diseño de Figma) ---------- */
const OFERTAS = [
  { id: "cartagena", tipo: "nacional", destino: "Cartagena de Indias", lugar: "Bolívar, Colombia", duracion: "4 días / 3 noches", precio: 1450000,
    salida: "Sáb 19 dic", sale: "06:10", llega: "07:45", regreso: "Mar 22 dic", regresa: "18:30", ruta: "Vuelo directo", cupos: 8 },
  { id: "san-andres", tipo: "nacional", destino: "San Andrés", lugar: "Archipiélago, Colombia", duracion: "5 días / 4 noches", precio: 2380000,
    salida: "Vie 18 dic", sale: "05:40", llega: "09:25", regreso: "Mar 22 dic", regresa: "14:50", ruta: "Escala en Bogotá", cupos: 5 },
  { id: "santa-marta", tipo: "nacional", destino: "Santa Marta y Tayrona", lugar: "Magdalena, Colombia", duracion: "4 días / 3 noches", precio: 1690000,
    salida: "Jue 3 dic", sale: "09:15", llega: "10:50", regreso: "Dom 6 dic", regresa: "16:20", ruta: "Vuelo directo", cupos: 12 },
  { id: "cancun", tipo: "internacional", destino: "Cancún", lugar: "Quintana Roo, México", duracion: "6 días / 5 noches", precio: 4250000,
    salida: "Vie 11 dic", sale: "23:55", llega: "06:10", regreso: "Jue 17 dic", regresa: "11:40", ruta: "Escala en Bogotá", cupos: 6 },
  { id: "punta-cana", tipo: "internacional", destino: "Punta Cana", lugar: "República Dominicana", duracion: "5 días / 4 noches", precio: 3780000,
    salida: "Sáb 12 dic", sale: "07:30", llega: "13:20", regreso: "Mié 16 dic", regresa: "09:15", ruta: "Escala en Panamá", cupos: 10 },
  { id: "panama", tipo: "internacional", destino: "Ciudad de Panamá", lugar: "Panamá", duracion: "4 días / 3 noches", precio: 2890000,
    salida: "Jue 7 ene", sale: "10:20", llega: "12:05", regreso: "Dom 10 ene", regresa: "15:45", ruta: "Vuelo directo", cupos: 9 }
];

const ETIQUETA_TIPO = { nacional: "Nacional", internacional: "Internacional" };

const formatoNumero = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

/* Formato igual al diseño: $1.450.000 */
const formatoPesos = { format: (valor) => "$" + formatoNumero.format(valor) };

const ICONO_AVION = '<svg class="oferta__avion" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>';

/* Quita tildes y pasa a minúsculas para comparar textos */
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

/* ---------- Render de ofertas ---------- */
function crearTarjeta(oferta) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "oferta";
  tarjeta.dataset.id = oferta.id;
  tarjeta.innerHTML = `
    <header class="oferta__cabecera">
      ${ICONO_AVION}
      <span class="oferta__tipo">${ETIQUETA_TIPO[oferta.tipo]}</span>
      <h3>${oferta.destino}</h3>
      <p class="oferta__lugar">${oferta.lugar}</p>
    </header>
    <div class="oferta__cuerpo">
      <div class="oferta__fila">
        <p class="oferta__dato">Duración <span class="oferta__valor">${oferta.duracion}</span></p>
        <p class="oferta__dato oferta__precio">Desde, por persona <span class="oferta__valor">${formatoPesos.format(oferta.precio)}</span></p>
      </div>
      <div class="oferta__vuelo">
        <div class="oferta__tramo">
          <p class="oferta__dato">Salida · ${oferta.salida} <span class="oferta__valor oferta__hora">${oferta.sale}</span></p>
          <span class="oferta__flecha" aria-hidden="true">→</span>
          <p class="oferta__dato" style="text-align:right">Llegada <span class="oferta__valor oferta__hora">${oferta.llega}</span></p>
        </div>
        <div class="oferta__tramo">
          <p class="oferta__dato">Regreso · ${oferta.regreso} <span class="oferta__valor oferta__hora">${oferta.regresa}</span></p>
        </div>
      </div>
      <p class="oferta__ruta">Salida desde Cúcuta (CUC) · ${oferta.ruta}</p>
      <div class="oferta__pie">
        <span class="oferta__cupos">${oferta.cupos} cupos disponibles</span>
        <button type="button" class="boton boton--primario" data-reservar="${oferta.id}">Reservar</button>
      </div>
    </div>`;
  return tarjeta;
}

/* ---------- Función 2: filtro por tipo y buscador ---------- */
function iniciarOfertas() {
  const lista = document.getElementById("lista-ofertas");
  const buscador = document.getElementById("buscar");
  const chips = document.querySelectorAll(".chip");
  const contador = document.getElementById("contador-numero");
  const vacio = document.getElementById("sin-resultados");
  if (!lista) return;

  let filtroActual = "todas";

  function pintar() {
    const texto = normalizar(buscador.value);
    const visibles = OFERTAS.filter((oferta) => {
      const coincideTipo = filtroActual === "todas" || oferta.tipo === filtroActual;
      const coincideTexto = texto === "" || normalizar(oferta.destino + " " + oferta.lugar).includes(texto);
      return coincideTipo && coincideTexto;
    });

    lista.replaceChildren();
    for (const oferta of visibles) {
      lista.appendChild(crearTarjeta(oferta));
    }

    contador.textContent = visibles.length === 1 ? "1 oferta" : visibles.length + " ofertas";
    vacio.hidden = visibles.length > 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filtroActual = chip.dataset.filtro;
      chips.forEach((otro) => {
        const activo = otro === chip;
        otro.classList.toggle("activo", activo);
        otro.setAttribute("aria-pressed", String(activo));
      });
      pintar();
    });
  });

  buscador.addEventListener("input", pintar);
  pintar();
}

/* ---------- Función 1: menú de navegación móvil ---------- */
function iniciarMenu() {
  const boton = document.getElementById("boton-menu");
  const menu = document.getElementById("menu-principal");
  if (!boton || !menu) return;

  function alternar(abrir) {
    menu.classList.toggle("abierto", abrir);
    boton.setAttribute("aria-expanded", String(abrir));
    boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
  }

  boton.addEventListener("click", () => alternar(!menu.classList.contains("abierto")));

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => alternar(false));
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("abierto")) {
      alternar(false);
      boton.focus();
    }
  });

  /* Marca como activo el enlace de la sección visible */
  const enlaces = menu.querySelectorAll(".menu__enlace");
  const secciones = Array.from(enlaces).map((e) => document.querySelector(e.getAttribute("href")));
  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) {
          enlaces.forEach((e) => e.classList.toggle("activo", e.getAttribute("href") === "#" + entrada.target.id));
        }
      }
    }, { rootMargin: "-40% 0px -55% 0px" });
    secciones.forEach((s) => s && observador.observe(s));
  }
}

/* ---------- Función 3: validación del formulario de contacto ---------- */
const REGLAS = {
  nombre(valor) {
    if (valor.length < 3) return "Escribe tu nombre completo (mínimo 3 letras).";
    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(valor)) return "El nombre solo puede tener letras y espacios.";
    return "";
  },
  correo(valor) {
    if (valor === "") return "El correo es obligatorio.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return "Escribe un correo válido, por ejemplo nombre@dominio.com.";
    return "";
  },
  telefono(valor) {
    const digitos = valor.replace(/[\s-]/g, "");
    if (digitos === "") return "El teléfono es obligatorio.";
    if (!/^3\d{9}$/.test(digitos)) return "Usa un celular colombiano de 10 dígitos que empiece por 3.";
    return "";
  },
  destino(valor) {
    return valor === "" ? "Selecciona un destino de interés." : "";
  },
  mensaje(valor) {
    if (valor.length < 10) return "Cuéntanos un poco más (mínimo 10 caracteres).";
    if (valor.length > 500) return "El mensaje no puede superar los 500 caracteres.";
    return "";
  }
};

function iniciarFormulario() {
  const formulario = document.getElementById("formulario");
  const resultado = document.getElementById("resultado");
  const selectDestino = document.getElementById("destino");
  if (!formulario) return;

  /* Llena el selector con los destinos disponibles */
  selectDestino.add(new Option("Selecciona un destino", ""));
  for (const oferta of OFERTAS) {
    selectDestino.add(new Option(oferta.destino, oferta.destino));
  }
  selectDestino.add(new Option("Otro destino", "Otro destino"));

  function validarCampo(nombre) {
    const campo = formulario.elements[nombre];
    const contenedor = campo.closest(".campo");
    const error = REGLAS[nombre](campo.value.trim());
    document.getElementById("error-" + nombre).textContent = error;
    contenedor.classList.toggle("invalido", error !== "");
    contenedor.classList.toggle("valido", error === "");
    campo.setAttribute("aria-invalid", String(error !== ""));
    return error === "";
  }

  Object.keys(REGLAS).forEach((nombre) => {
    const campo = formulario.elements[nombre];
    campo.addEventListener("blur", () => validarCampo(nombre));
    campo.addEventListener("input", () => {
      if (campo.closest(".campo").classList.contains("invalido")) validarCampo(nombre);
    });
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let primerError = null;
    let todoValido = true;

    for (const nombre of Object.keys(REGLAS)) {
      if (!validarCampo(nombre)) {
        todoValido = false;
        if (!primerError) primerError = formulario.elements[nombre];
      }
    }

    if (!todoValido) {
      resultado.hidden = true;
      primerError.focus();
      return;
    }

    const datos = {
      nombre: formulario.elements.nombre.value.trim(),
      destino: formulario.elements.destino.value,
      telefono: formulario.elements.telefono.value.trim(),
      correo: formulario.elements.correo.value.trim(),
      mensaje: formulario.elements.mensaje.value.trim()
    };
    const texto = `Hola, soy ${datos.nombre}. Me interesa el destino: ${datos.destino}. ${datos.mensaje} Mi contacto: ${datos.telefono} / ${datos.correo}`;

    resultado.hidden = false;
    resultado.innerHTML = "";
    const parrafo = document.createElement("p");
    parrafo.textContent = `Datos validados, ${datos.nombre.split(" ")[0]}. Este formulario no envía información a ningún servidor: para contactar a un asesor, envía tu mensaje por WhatsApp.`;
    const enlace = document.createElement("a");
    enlace.className = "boton boton--primario";
    enlace.target = "_blank";
    enlace.rel = "noopener";
    enlace.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
    enlace.textContent = "Enviar por WhatsApp";
    resultado.append(parrafo, enlace);
  });
}

/* ---------- Función 4: diálogo de reserva con cálculo del total ---------- */
function iniciarReserva() {
  const dialogo = document.getElementById("dialogo-reserva");
  const lista = document.getElementById("lista-ofertas");
  const titulo = document.getElementById("dialogo-titulo");
  const resumen = document.getElementById("dialogo-resumen");
  const viajeros = document.getElementById("viajeros");
  const total = document.getElementById("dialogo-total");
  const error = document.getElementById("error-viajeros");
  const whatsapp = document.getElementById("dialogo-whatsapp");
  if (!dialogo || !lista) return;

  let ofertaActual = null;
  let botonOrigen = null;

  function actualizar() {
    const cantidad = Number(viajeros.value);
    const maximo = Math.min(10, ofertaActual.cupos);
    const valido = Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= maximo;

    if (!valido) {
      error.textContent = `Indica entre 1 y ${maximo} viajeros.`;
      total.textContent = "—";
      whatsapp.setAttribute("aria-disabled", "true");
      whatsapp.style.pointerEvents = "none";
      whatsapp.style.opacity = "0.5";
      return;
    }

    error.textContent = "";
    total.textContent = formatoPesos.format(ofertaActual.precio * cantidad);
    const mensaje = `Hola, quiero reservar ${cantidad} ${cantidad === 1 ? "cupo" : "cupos"} para ${ofertaActual.destino} (salida ${ofertaActual.salida}, desde Cúcuta). Total estimado: ${formatoPesos.format(ofertaActual.precio * cantidad)}.`;
    whatsapp.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    whatsapp.removeAttribute("aria-disabled");
    whatsapp.style.pointerEvents = "";
    whatsapp.style.opacity = "";
  }

  /* Delegación de eventos: las tarjetas se vuelven a crear al filtrar */
  lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-reservar]");
    if (!boton) return;
    ofertaActual = OFERTAS.find((o) => o.id === boton.dataset.reservar);
    botonOrigen = boton;
    titulo.textContent = "Reservar " + ofertaActual.destino;
    resumen.textContent = `${ofertaActual.duracion} · Salida ${ofertaActual.salida} a las ${ofertaActual.sale} desde Cúcuta · ${formatoPesos.format(ofertaActual.precio)} por persona.`;
    viajeros.max = Math.min(10, ofertaActual.cupos);
    viajeros.value = 1;
    actualizar();
    dialogo.showModal();
  });

  viajeros.addEventListener("input", actualizar);
  dialogo.addEventListener("close", () => botonOrigen && botonOrigen.focus());
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });
}

/* ---------- Función 5: preguntas frecuentes desplegables ---------- */
function iniciarPreguntas() {
  const botones = document.querySelectorAll(".pregunta__boton");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const abierto = boton.getAttribute("aria-expanded") === "true";
      /* Solo una respuesta abierta a la vez */
      botones.forEach((otro) => {
        otro.setAttribute("aria-expanded", "false");
        document.getElementById(otro.getAttribute("aria-controls")).hidden = true;
      });
      if (!abierto) {
        boton.setAttribute("aria-expanded", "true");
        document.getElementById(boton.getAttribute("aria-controls")).hidden = false;
      }
    });
  });
}

/* ---------- Función 6: tema claro / oscuro ---------- */
function iniciarTema() {
  const boton = document.getElementById("boton-tema");
  const icono = document.getElementById("icono-tema");
  const texto = document.getElementById("texto-tema");
  if (!boton) return;

  function aplicar(tema) {
    if (tema === "oscuro") {
      document.documentElement.setAttribute("data-theme", "oscuro");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const oscuro = tema === "oscuro";
    boton.setAttribute("aria-pressed", String(oscuro));
    icono.textContent = oscuro ? "☀️" : "🌙";
    texto.textContent = oscuro ? "Modo claro" : "Modo oscuro";
    try { localStorage.setItem("aerocana-tema", tema); } catch (e) { /* almacenamiento no disponible */ }
  }

  let guardado = null;
  try { guardado = localStorage.getItem("aerocana-tema"); } catch (e) { /* ignorar */ }
  if (guardado === null && window.matchMedia("(prefers-color-scheme: dark)").matches) guardado = "oscuro";
  aplicar(guardado === "oscuro" ? "oscuro" : "claro");

  boton.addEventListener("click", () => {
    aplicar(document.documentElement.hasAttribute("data-theme") ? "claro" : "oscuro");
  });
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  iniciarMenu();
  iniciarOfertas();
  iniciarFormulario();
  iniciarReserva();
  iniciarPreguntas();
  iniciarTema();
});
