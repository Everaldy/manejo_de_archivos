/*
  AgroData Exam - Semana 11
  Tema: Manejo de archivos y datos simples; integridad y organizacion de informacion.

  INSTRUCCION PARA EL ESTUDIANTE:
  Este archivo contiene fallas intencionales marcadas con TODO-EXAMEN.
  Debes diagnosticar, corregir, probar y documentar los cambios.
*/

let registros = [];
let inventario = [];

const STORAGE_KEY = "agrodata_exam_registros";

const form = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensaje");
const tablaRegistros = document.getElementById("tablaRegistros");
const diagnosticoArchivos = document.getElementById("diagnosticoArchivos");
const inventarioLista = document.getElementById("inventarioLista");

const kpiRegistros = document.getElementById("kpiRegistros");
const kpiTotal = document.getElementById("kpiTotal");
const kpiPromedio = document.getElementById("kpiPromedio");
const kpiAlertas = document.getElementById("kpiAlertas");
const filtroRegistros = document.getElementById("filtroRegistros");

let registrosFiltrados = []; // Array para mantener filtro en tiempo real

document.addEventListener("DOMContentLoaded", () => {
  cargarDesdeLocalStorage();
  renderizarTodo();
  
  // Evento para filtrar en tiempo real
  filtroRegistros.addEventListener("input", (event) => {
    const termino = event.target.value.toLowerCase().trim();
    if (termino === "") {
      registrosFiltrados = [];
    } else {
      registrosFiltrados = registros.filter(reg =>
        reg.producto.toLowerCase().includes(termino) ||
        reg.responsable.toLowerCase().includes(termino) ||
        reg.fecha.includes(termino)
      );
    }
    renderizarTabla();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const registro = obtenerDatosFormulario();
  const validacion = validarRegistro(registro);

  if (!validacion.ok) {
    mostrarMensaje(validacion.mensaje, "error");
    return;
  }

  registros.push(registro);
  guardarEnLocalStorage();
  limpiarFormulario();
  filtroRegistros.value = ""; // Limpiar búsqueda
  registrosFiltrados = []; // Resetear filtro
  renderizarTodo();
  mostrarMensaje("Registro guardado correctamente.", "ok");
});

document.getElementById("btnCargarCSV").addEventListener("click", cargarCSV);
document.getElementById("btnCargarJSON").addEventListener("click", cargarJSON);
document.getElementById("btnExportar").addEventListener("click", exportarReporte);
document.getElementById("btnLimpiar").addEventListener("click", limpiarDatos);

function obtenerDatosFormulario() {
  return {
    fecha: document.getElementById("fecha").value,
    producto: document.getElementById("producto").value.trim(),
    cantidad: document.getElementById("cantidad").value.trim(),
    unidad: document.getElementById("unidad").value,
    responsable: document.getElementById("responsable").value.trim()
  };
}

function validarRegistro(registro) {
  // TODO-EXAMEN 1: CORREGIDO
  // Valida completamente: campos vacios, cantidad numerica, cantidad negativa,
  // unidad obligatoria, responsable obligatorio y duplicados por fecha + producto.

  if (registro.fecha === "") {
    return { ok: false, mensaje: "La fecha es obligatoria." };
  }

  if (registro.producto === "") {
    return { ok: false, mensaje: "El producto es obligatorio." };
  }

  if (registro.cantidad === "") {
    return { ok: false, mensaje: "La cantidad es obligatoria." };
  }

  const cantidadNumero = parseFloat(registro.cantidad);
  if (isNaN(cantidadNumero)) {
    return { ok: false, mensaje: "La cantidad debe ser un número válido." };
  }

  if (cantidadNumero < 0) {
    return { ok: false, mensaje: "La cantidad no puede ser negativa." };
  }

  if (registro.unidad === "") {
    return { ok: false, mensaje: "La unidad es obligatoria." };
  }

  if (registro.responsable === "") {
    return { ok: false, mensaje: "El responsable es obligatorio." };
  }

  // Validar duplicados por fecha + producto
  const duplicado = registros.some(r => r.fecha === registro.fecha && r.producto === registro.producto);
  if (duplicado) {
    return { ok: false, mensaje: "Ya existe un registro con esa fecha y producto." };
  }

  return { ok: true, mensaje: "Registro valido." };
}

function clasificarRegistro(registro) {
  // TODO-EXAMEN 2: CORREGIDO
  // Clasifica cada registro segun su integridad.
  // Retorna: "ok", "warning" o "error".
  // Reglas:
  // - error: cantidad no numerica, negativa o campos incompletos.
  // - warning: cantidad igual a 0 o mayor a 1000.
  // - ok: registro coherente.

  // Validar campos incompletos
  if (!registro.fecha || !registro.producto || !registro.cantidad || !registro.unidad || !registro.responsable) {
    return "error";
  }

  // Validar cantidad numerica
  const cantidadNumero = parseFloat(registro.cantidad);
  if (isNaN(cantidadNumero)) {
    return "error";
  }

  // Validar cantidad negativa
  if (cantidadNumero < 0) {
    return "error";
  }

  // Validar warnings
  if (cantidadNumero === 0 || cantidadNumero > 1000) {
    return "warning";
  }

  return "ok";
}

function renderizarTodo() {
  renderizarTabla();
  renderizarKPIs();
  renderizarInventario();
}

function renderizarTabla() {
  tablaRegistros.innerHTML = "";

  // Si hay filtro activo, usar registrosFiltrados; si no, usar todos
  const registrosAMostrar = registrosFiltrados.length > 0 ? registrosFiltrados : registros;

  if (registrosAMostrar.length === 0) {
    if (registros.length === 0) {
      tablaRegistros.innerHTML = `<tr><td colspan="6">No hay registros cargados.</td></tr>`;
    } else {
      tablaRegistros.innerHTML = `<tr><td colspan="6">No se encontraron registros que coincidan con la búsqueda.</td></tr>`;
    }
    return;
  }

  registrosAMostrar.forEach((registro) => {
    const estado = clasificarRegistro(registro);
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${registro.fecha}</td>
      <td>${registro.producto}</td>
      <td>${registro.cantidad}</td>
      <td>${registro.unidad}</td>
      <td>${registro.responsable}</td>
      <td><span class="badge ${estado}">${estado}</span></td>
    `;

    tablaRegistros.appendChild(fila);
  });
}

function renderizarKPIs() {
  // TODO-EXAMEN 3: CORREGIDO
  // El calculo del total se corrige convirtiendo cantidad a numero.
  // Solo suma registros validos.

  const total = registros.reduce((acumulado, item) => {
    const cantidad = parseFloat(item.cantidad);
    return acumulado + (isNaN(cantidad) ? 0 : cantidad);
  }, 0);
  const promedio = registros.length > 0 ? total / registros.length : 0;
  const alertas = registros.filter((item) => clasificarRegistro(item) !== "ok").length;

  kpiRegistros.textContent = registros.length;
  kpiTotal.textContent = total.toFixed(2);
  kpiPromedio.textContent = promedio.toFixed(2);
  kpiAlertas.textContent = alertas;
}

async function cargarCSV() {
  try {
    const respuesta = await fetch("data/produccion_base.csv");
    const texto = await respuesta.text();

    const nuevosRegistros = convertirCSV(texto);
    registros = registros.concat(nuevosRegistros);

    guardarEnLocalStorage();
    renderizarTodo();
    diagnosticoArchivos.textContent = "CSV cargado. Revisa si los registros importados mantienen integridad.";
    diagnosticoArchivos.className = "message warning";
  } catch (error) {
    diagnosticoArchivos.textContent = "No fue posible cargar el CSV. Revisa la ruta del archivo o usa Live Server.";
    diagnosticoArchivos.className = "message error";
    console.error(error);
  }
}

function convertirCSV(texto) {
  // TODO-EXAMEN 4: CORREGIDO
  // Conversion completa: ignora encabezado, separa columnas,
  // limpia espacios y construye objetos con fecha, producto, cantidad, unidad, responsable.

  const lineas = texto.split("\n").filter(linea => linea.trim() !== "");

  // Ignorar encabezado (primera linea)
  return lineas.slice(1).map((linea) => {
    const columnas = linea.split(",").map(col => col.trim());
    return {
      fecha: columnas[0],
      producto: columnas[1],
      cantidad: columnas[2],
      unidad: columnas[3],
      responsable: columnas[4]
    };
  }).filter(registro => registro.fecha && registro.producto); // Filtrar registros incompletos
}

async function cargarJSON() {
  try {
    const respuesta = await fetch("data/inventario_base.json");
    inventario = await respuesta.json();
    renderizarInventario();
    diagnosticoArchivos.textContent = "JSON de inventario cargado. Revisa integridad de stock.";
    diagnosticoArchivos.className = "message warning";
  } catch (error) {
    diagnosticoArchivos.textContent = "No fue posible cargar el JSON. Revisa la ruta o ejecuta con Live Server.";
    diagnosticoArchivos.className = "message error";
    console.error(error);
  }
}

function renderizarInventario() {
  if (inventario.length === 0) {
    inventarioLista.className = "inventory-empty";
    inventarioLista.textContent = "No hay inventario cargado.";
    return;
  }

  inventarioLista.className = "inventory-grid";
  inventarioLista.innerHTML = "";

  inventario.forEach((item) => {
    // TODO-EXAMEN 5: CORREGIDO
    // Marca como error el stock negativo y como advertencia el stock igual a cero.
    let estado = "ok";
    if (item.stock < 0) {
      estado = "error";
    } else if (item.stock === 0) {
      estado = "warning";
    }

    const card = document.createElement("div");
    card.className = "inventory-item";
    card.innerHTML = `
      <strong>${item.nombre}</strong>
      <span>Codigo: ${item.codigo}</span><br />
      <span>Stock: ${item.stock} ${item.unidad}</span><br />
      <span class="badge ${estado}">${estado}</span>
    `;
    inventarioLista.appendChild(card);
  });
}

function guardarEnLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
}

function cargarDesdeLocalStorage() {
  // TODO-EXAMEN 6: CORREGIDO
  // Protege contra JSON dañado con try/catch.
  // Evita que la aplicacion se rompa si los datos son invalidos.

  const datos = localStorage.getItem(STORAGE_KEY);
  if (datos) {
    try {
      registros = JSON.parse(datos);
    } catch (error) {
      console.error("Error al cargar datos de localStorage:", error);
      registros = [];
      console.warn("Datos locales corrompidos. Se inicia con lista vacía.");
    }
  }
}

function limpiarDatos() {
  if (!confirm("Deseas borrar todos los registros locales?")) return;

  registros = [];
  inventario = [];
  localStorage.removeItem(STORAGE_KEY);
  renderizarTodo();
  mostrarMensaje("Datos limpiados correctamente.", "warning");
  diagnosticoArchivos.textContent = "Datos locales eliminados.";
  diagnosticoArchivos.className = "message warning";
}

function exportarReporte() {
  // TODO-EXAMEN 7: CORREGIDO
  // Reporte completo con registros, resumen, alertas y fecha de generacion.

  const total = registros.reduce((acumulado, item) => {
    const cantidad = parseFloat(item.cantidad);
    return acumulado + (isNaN(cantidad) ? 0 : cantidad);
  }, 0);
  const promedio = registros.length > 0 ? total / registros.length : 0;
  const alertas = registros.filter((item) => clasificarRegistro(item) !== "ok");

  const reporte = {
    fechaGeneracion: new Date().toISOString(),
    resumen: {
      totalRegistros: registros.length,
      totalProducto: total.toFixed(2),
      promedioPorRegistro: promedio.toFixed(2),
      alertasEncontradas: alertas.length
    },
    alertas: alertas.map(reg => ({
      fecha: reg.fecha,
      producto: reg.producto,
      cantidad: reg.cantidad,
      estado: clasificarRegistro(reg)
    })),
    registros: registros
  };

  const blob = new Blob([JSON.stringify(reporte, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `reporte_agrodata_${new Date().getTime()}.json`;
  enlace.click();

  URL.revokeObjectURL(url);
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `message ${tipo}`;
}

function limpiarFormulario() {
  form.reset();
}
