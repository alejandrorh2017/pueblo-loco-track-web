const ACTIVIDADES = [
  {
    id: "cuatrimotos",
    nombre: "CUATRIMOTOS",
    descripcion: "Recorrido guiado en cuatrimoto por vía destapada en La Calera.",
    imagen: "img/cuatrimotos.jpg"
  },
  {
    id: "parapente",
    nombre: "PARAPENTE",
    descripcion: "Vuelo en parapente con vista a Bogotá, La Calera y el embalse.",
    imagen: "img/parapente.jpg"
  },
  {
    id: "paintball",
    nombre: "PAINTBALL",
    descripcion: "Juego de acción y estrategia en campo con marcadoras y protección.",
    imagen: "img/paintball.jpg"
  },
  {
    id: "simulador",
    nombre: "SIMULADOR",
    descripcion: "Experiencia virtual de conducción en simulador con entorno dinámico.",
    imagen: "img/simulador.jpg"
  },
  {
    id: "tiro-al-blanco",
    nombre: "TIRO AL BLANCO",
    descripcion: "Pon a prueba tu puntería en campo de tiro con marcadoras.",
    imagen: "img/tiro-al-blanco.jpg"
  },
  {
    id: "restaurante",
    nombre: "RESTAURANTE",
    descripcion: "Platos a la carta en las instalaciones de Pueblo Loco Track.",
    imagen: "img/restaurante.jpg"
  },
  {
    id: "cabalgatas",
    nombre: "CABALGATAS",
    descripcion: "Recorrido turístico a caballo por senderos naturales en calma.",
    imagen: "img/cabalgatas.jpg"
  },
  {
    id: "glamping",
    nombre: "GLAMPING",
    descripcion: "Estadía y descanso cerca de Bogotá en entorno campestre.",
    imagen: "img/glamping.jpg"
  }
];

const gridActividades = document.getElementById("gridActividades");
const selectorActividades = document.getElementById("selectorActividades");
const resumenSeleccion = document.getElementById("resumenSeleccion");
const btnContinuarReserva = document.getElementById("btnContinuarReserva");
const panelFormularioVisita = document.getElementById("panelFormularioVisita");

const seleccionadas = new Set();
const visitasRegistradas = new Map();

ACTIVIDADES.forEach((act) => {
  const art = document.createElement("article");
  art.className = "tarjeta-actividad";
  art.innerHTML = `
    <img src="${act.imagen}" alt="${act.nombre}" />
    <div class="info-tarjeta">
      <h3>${act.nombre}</h3>
      <p class="desc-tarjeta">${act.descripcion}</p>
      <a href="#reservar" class="btn-pill-oscuro" data-act="${act.nombre}">Seleccionar en visita →</a>
    </div>
  `;
  gridActividades.appendChild(art);

  const cardSel = document.createElement("div");
  cardSel.className = "card-sel";
  cardSel.dataset.actividad = act.nombre;
  cardSel.innerHTML = `
    <img src="${act.imagen}" alt="${act.nombre}" />
    <span>${act.nombre}</span>
    <span class="check-circulo">✓</span>
  `;
  cardSel.addEventListener("click", () => {
    if (seleccionadas.has(act.nombre)) {
      seleccionadas.delete(act.nombre);
      cardSel.classList.remove("seleccionada");
    } else {
      seleccionadas.add(act.nombre);
      cardSel.classList.add("seleccionada");
    }
    actualizarResumenSeleccion();
  });
  selectorActividades.appendChild(cardSel);
});

gridActividades.addEventListener("click", (e) => {
  const enlace = e.target.closest("[data-act]");
  if (!enlace) return;
  const nombreAct = enlace.dataset.act;
  seleccionadas.add(nombreAct);
  document.querySelectorAll(".card-sel").forEach((c) => {
    if (c.dataset.actividad === nombreAct) c.classList.add("seleccionada");
  });
  actualizarResumenSeleccion();
  panelFormularioVisita.classList.remove("oculto");
});

function actualizarResumenSeleccion() {
  if (seleccionadas.size === 0) {
    resumenSeleccion.textContent = "Actividades seleccionadas: ninguna";
  } else {
    resumenSeleccion.textContent = `Actividades seleccionadas (${seleccionadas.size}): ${Array.from(seleccionadas).join(", ")}`;
  }
}

btnContinuarReserva.addEventListener("click", () => {
  if (seleccionadas.size === 0) {
    resumenSeleccion.textContent = "Selecciona al menos una actividad antes de continuar.";
    return;
  }
  panelFormularioVisita.classList.remove("oculto");
});

const tipoVisita = document.getElementById("tipoVisita");
const bloqueHora = document.getElementById("bloqueHora");
const horaLlegada = document.getElementById("horaLlegada");
const formVisita = document.getElementById("formVisita");
const resultadoCodigo = document.getElementById("resultadoCodigo");

function actualizarHoraVisita() {
  if (tipoVisita.value === "RESERVA") {
    bloqueHora.classList.remove("oculto");
    horaLlegada.required = true;
  } else {
    bloqueHora.classList.add("oculto");
    horaLlegada.required = false;
    horaLlegada.value = "";
  }
}

tipoVisita.addEventListener("change", actualizarHoraVisita);
actualizarHoraVisita();

formVisita.addEventListener("submit", (e) => {
  e.preventDefault();
  if (seleccionadas.size === 0) {
    resultadoCodigo.classList.remove("oculto");
    resultadoCodigo.textContent = "Debes elegir al menos una actividad arriba.";
    return;
  }

  const tipo = tipoVisita.value;
  const documento = document.getElementById("documento").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const fecha = document.getElementById("fechaVisita").value;
  const personas = document.getElementById("numPersonas").value;
  const hora = horaLlegada.value;

  if (tipo === "RESERVA" && (!hora || hora < "08:30" || hora > "17:00")) {
    resultadoCodigo.classList.remove("oculto");
    resultadoCodigo.textContent = "Para RESERVA debes confirmar una hora entre 08:30 y 17:00.";
    return;
  }

  const codigo = `PLT-${Math.floor(1000 + Math.random() * 9000)}`;
  const registro = {
    codigo,
    tipo,
    documento,
    telefono,
    fecha,
    hora: tipo === "RESERVA" ? hora : "No requerida (Prereserva)",
    personas,
    actividades: Array.from(seleccionadas),
    estado: "ACTIVA"
  };

  visitasRegistradas.set(codigo, registro);

  resultadoCodigo.classList.remove("oculto");
  resultadoCodigo.innerHTML = `
    <p><strong>${tipo} registrada</strong> (pago presencial en el punto físico).</p>
    <p>Tu código de gestión para revisar, editar o cancelar es: <strong>${codigo}</strong></p>
  `;

  formVisita.reset();
  actualizarHoraVisita();
});

// CONSULTAR, EDITAR O CANCELAR POR CÓDIGO DE GESTIÓN
const inputCodigoConsulta = document.getElementById("inputCodigoConsulta");
const btnBuscarCodigo = document.getElementById("btnBuscarCodigo");
const detalleVisitaGestion = document.getElementById("detalleVisitaGestion");

btnBuscarCodigo.addEventListener("click", () => {
  const codigoBuscado = inputCodigoConsulta.value.trim().toUpperCase();
  const visita = visitasRegistradas.get(codigoBuscado);

  if (!visita) {
    detalleVisitaGestion.innerHTML = "<p>No se encontró ninguna visita con ese código en esta sesión.</p>";
    return;
  }

  renderizarDetalleVisita(visita);
});

function renderizarDetalleVisita(visita) {
  detalleVisitaGestion.innerHTML = `
    <div class="resena-item">
      <p><strong>Código:</strong> ${visita.codigo} | <strong>Tipo:</strong> ${visita.tipo} | <strong>Estado:</strong> ${visita.estado}</p>
      <p><strong>Documento:</strong> ${visita.documento} | <strong>Personas:</strong> ${visita.personas}</p>
      <p><strong>Fecha:</strong> ${visita.fecha} | <strong>Hora:</strong> ${visita.hora}</p>
      <p><strong>Actividades:</strong> ${visita.actividades.join(", ")}</p>
      ${
        visita.estado === "ACTIVA"
          ? `<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
               <label style="font-size:0.85rem;">Nueva fecha: <input type="date" id="editFecha" value="${visita.fecha}" /></label>
               <label style="font-size:0.85rem;">Personas: <input type="number" id="editPersonas" min="1" value="${visita.personas}" style="width:70px;" /></label>
               <button type="button" id="btnGuardarEdicion" class="btn-indigo">Guardar cambios</button>
               <button type="button" id="btnCancelarVisita" class="btn-rojo">Cancelar visita</button>
             </div>`
          : ""
      }
    </div>
  `;

  const btnGuardarEdicion = document.getElementById("btnGuardarEdicion");
  const btnCancelarVisita = document.getElementById("btnCancelarVisita");

  if (btnGuardarEdicion) {
    btnGuardarEdicion.addEventListener("click", () => {
      visita.fecha = document.getElementById("editFecha").value || visita.fecha;
      visita.personas = document.getElementById("editPersonas").value || visita.personas;
      renderizarDetalleVisita(visita);
    });
  }

  if (btnCancelarVisita) {
    btnCancelarVisita.addEventListener("click", () => {
      visita.estado = "CANCELADA";
      renderizarDetalleVisita(visita);
    });
  }
}

// RESEÑAS PÚBLICAS APROBADAS
const listaResenasPublicas = document.getElementById("listaResenasPublicas");
const resenasAprobadas = [
  { autor: "Visitante verificada", calificacion: "5/5", texto: "Excelente ruta en cuatrimotos y muy buena atención en el parque." },
  { autor: "Visitante verificado", calificacion: "5/5", texto: "Buen ambiente en paintball y pago presencial sin complicaciones." }
];

resenasAprobadas.forEach((r) => {
  const div = document.createElement("div");
  div.className = "resena-item";
  div.innerHTML = `<strong>${r.autor} — ${r.calificacion}</strong><p>${r.texto}</p>`;
  listaResenasPublicas.appendChild(div);
});

// RESEÑA POR QR: SOLO SE MUESTRA TRAS ESCANEAR EL QR
const seccionResenaQr = document.getElementById("resena-qr");
const etiquetaQrActivo = document.getElementById("etiquetaQrActivo");
const formResenaQr = document.getElementById("formResenaQr");
const fotosQr = document.getElementById("fotosQr");
const btnEnviarResenaQr = document.getElementById("btnEnviarResenaQr");
const mensajeResenaQr = document.getElementById("mensajeResenaQr");

function verificarAccesoQr() {
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash || "";
  const qrParam = params.get("qr");
  const qrHash = hash.includes("qr=") ? hash.split("qr=")[1] : null;
  const codigoQr = qrParam || qrHash;

  if (codigoQr) {
    seccionResenaQr.classList.remove("oculto");
    etiquetaQrActivo.textContent = codigoQr;
  }
}

verificarAccesoQr();

formResenaQr.addEventListener("submit", (e) => {
  e.preventDefault();
  if (fotosQr.files.length > 5) {
    mensajeResenaQr.textContent = "Solo puedes adjuntar hasta 5 fotos por reseña.";
    return;
  }

  mensajeResenaQr.textContent = "Reseña enviada y bloqueada para este código QR. Queda pendiente de revisión por el administrador.";
  btnEnviarResenaQr.disabled = true;
  Array.from(formResenaQr.elements).forEach((el) => {
    el.disabled = true;
  });
});