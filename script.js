

// ============================================================
// SECCIÓN 1 – Objetos y Arrays
// ============================================================

/** Array principal donde se almacenan todos los alumnos */
const alumnos = [];

/** Estado de la vista: filtro activo y orden */
let filtroActivo = "todos";
let ordenAscendente = true;


// ============================================================
// SECCIÓN 2 – Funciones
// ============================================================

/**
 * Crea y devuelve un objeto alumno.
 * @param {string} nombre
 * @param {number} edad
 * @param {number[]} notas  Array de números
 * @returns {{ nombre: string, edad: number, notas: number[] }}
 */
function crearAlumno(nombre, edad, notas) {
  return { nombre, edad, notas };
}

/**
 * Calcula el promedio de un array de notas usando reduce.
 * @param {number[]} notas
 * @returns {number}
 */
function calcularPromedio(notas) {
  // SECCIÓN 4 – reduce para calcular promedio
  const suma = notas.reduce((acum, nota) => acum + nota, 0);
  return suma / notas.length;
}

/**
 * Devuelve la condición académica según el promedio.
 * @param {number} promedio
 * @returns {"Aprobado"|"Desaprobado"}
 */
function obtenerCondicion(promedio) {
  // SECCIÓN 3 – Estructura de decisión
  if (promedio >= 6) {
    return "Aprobado";
  } else {
    return "Desaprobado";
  }
}


// ============================================================
// SECCIÓN 3 – Validación de formulario (errores en el DOM)
// ============================================================

/**
 * Valida los datos del formulario.
 * Muestra mensajes de error en el DOM si hay problemas.
 * @param {string} nombre
 * @param {string} edadStr
 * @param {string} notasStr
 * @returns {{ valido: boolean, edad: number, notas: number[] }}
 */
function validarFormulario(nombre, edadStr, notasStr) {
  const contenedorErrores = document.getElementById("errores");
  contenedorErrores.innerHTML = "";       // limpiamos errores anteriores
  const errores = [];

  // Validar nombre no vacío
  if (nombre.trim() === "") {
    errores.push("El nombre no puede estar vacío.");
  }

  // Validar edad mayor a cero
  const edad = Number(edadStr);
  if (isNaN(edad) || edad <= 0) {
    errores.push("La edad debe ser un número mayor a cero.");
  }

  // SECCIÓN 4 – map para convertir a números, filter para eliminar inválidas
  const notasRaw = notasStr.split(",");
  const notasNum = notasRaw
    .map(n => Number(n.trim()))               // convertir a número
    .filter(n => !isNaN(n) && n >= 0 && n <= 10); // eliminar inválidas

  if (notasNum.length === 0) {
    errores.push("Ingresá al menos una nota válida (número entre 0 y 10).");
  }

  // Mostrar errores en el DOM
  if (errores.length > 0) {
    errores.forEach(err => {
      const p = document.createElement("p");
      p.textContent = err;
      contenedorErrores.appendChild(p);
    });
    return { valido: false, edad: 0, notas: [] };
  }

  return { valido: true, edad, notas: notasNum };
}


// ============================================================
// SECCIÓN 4 – Métodos de Arrays
// ============================================================

/**
 * Busca un alumno por nombre exacto (case-insensitive).
 * Usa: find
 * @param {string} nombre
 * @returns {object|undefined}
 */
function buscarAlumnoPorNombre(nombre) {
  return alumnos.find(
    a => a.nombre.toLowerCase() === nombre.toLowerCase()
  );
}

/**
 * Verifica si HAY al menos un alumno desaprobado.
 * Usa: some
 * @returns {boolean}
 */
function hayDesaprobados() {
  return alumnos.some(a => obtenerCondicion(calcularPromedio(a.notas)) === "Desaprobado");
}

/**
 * Verifica si TODOS los alumnos aprobaron.
 * Usa: every
 * @returns {boolean}
 */
function todosAprobaron() {
  return alumnos.every(a => obtenerCondicion(calcularPromedio(a.notas)) === "Aprobado");
}

/**
 * Devuelve solo los alumnos aprobados (extra opcional).
 * Usa: filter
 * @returns {object[]}
 */
function obtenerAprobados() {
  return alumnos.filter(
    a => obtenerCondicion(calcularPromedio(a.notas)) === "Aprobado"
  );
}

/**
 * Devuelve solo los alumnos desaprobados (extra opcional).
 * Usa: filter
 * @returns {object[]}
 */
function obtenerDesaprobados() {
  return alumnos.filter(
    a => obtenerCondicion(calcularPromedio(a.notas)) === "Desaprobado"
  );
}

/**
 * Devuelve el alumno con el mejor promedio.
 * Usa: reduce
 * @returns {object|null}
 */
function obtenerMejorAlumno() {
  if (alumnos.length === 0) return null;
  return alumnos.reduce((mejor, actual) => {
    return calcularPromedio(actual.notas) > calcularPromedio(mejor.notas)
      ? actual
      : mejor;
  });
}


// ============================================================
// SECCIÓN 5 – Estructuras repetitivas
// ============================================================

/**
 * Genera el HTML de detalle de notas usando for clásico.
 * @param {number[]} notas
 * @returns {string}
 */
function generarTextoNotas(notas) {
  let texto = "";
  // for clásico para recorrer notas
  for (let i = 0; i < notas.length; i++) {
    texto += notas[i];
    if (i < notas.length - 1) texto += ", ";
  }
  return texto;
}

/**
 * Genera un string con las propiedades de un alumno usando for...in.
 * (Para demostrar el uso de for...in sobre objeto)
 * @param {object} alumno
 * @returns {string}
 */
function inspeccionarAlumno(alumno) {
  let info = "";
  // for...in para recorrer propiedades del objeto
  for (const propiedad in alumno) {
    info += `${propiedad}: ${alumno[propiedad]} | `;
  }
  return info.slice(0, -3); // quitar último " | "
}

/**
 * Calcula el promedio general del curso usando for...of.
 * @returns {number|null}
 */
function calcularPromedioGeneral() {
  if (alumnos.length === 0) return null;
  let sumaPromedios = 0;

  // for...of para recorrer array de alumnos
  for (const alumno of alumnos) {
    sumaPromedios += calcularPromedio(alumno.notas);
  }

  return sumaPromedios / alumnos.length;
}


// ============================================================
// SECCIÓN 6 – Manipulación del DOM
// ============================================================

/**
 * Renderiza toda la interfaz: lista + estadísticas.
 */
function renderizar() {
  renderizarEstadisticas();
  renderizarLista();
}

/**
 * Actualiza las estadísticas generales en el DOM.
 */
function renderizarEstadisticas() {
  const total        = alumnos.length;
  const aprobados    = obtenerAprobados().length;
  const desaprobados = obtenerDesaprobados().length;
  const promGeneral  = calcularPromedioGeneral();
  const mejor        = obtenerMejorAlumno();

  document.getElementById("stat-total").textContent       = total;
  document.getElementById("stat-aprobados").textContent   = aprobados;
  document.getElementById("stat-desaprobados").textContent= desaprobados;
  document.getElementById("stat-promedio").textContent    =
    promGeneral !== null ? promGeneral.toFixed(2) : "—";

  // Mostrar mejor alumno
  const mejorEl = document.getElementById("mejor-alumno-info");
  if (mejor) {
    const prom = calcularPromedio(mejor.notas).toFixed(2);
    mejorEl.innerHTML =
      `🏆 Mejor alumno: <strong>${mejor.nombre}</strong> — promedio <strong>${prom}</strong>`;
  } else {
    mejorEl.innerHTML = "";
  }
}

/**
 * Construye y muestra la lista de alumnos según filtro y orden.
 * Usa: for...of (iteración), map, filter, sort (extras).
 */
function renderizarLista() {
  const contenedor = document.getElementById("lista-alumnos");
  contenedor.innerHTML = "";

  // Obtener lista según filtro activo (extra: filtrar)
  let lista;
  if (filtroActivo === "aprobados") {
    lista = obtenerAprobados();
  } else if (filtroActivo === "desaprobados") {
    lista = obtenerDesaprobados();
  } else {
    lista = [...alumnos]; // copia para no mutar el original
  }

  // Extra: ordenar por promedio
  lista.sort((a, b) => {
    const diff = calcularPromedio(a.notas) - calcularPromedio(b.notas);
    return ordenAscendente ? diff : -diff;
  });

  if (lista.length === 0) {
    contenedor.innerHTML =
      '<div class="empty-state"><span>📋</span>No hay alumnos para mostrar.</div>';
    return;
  }

  // for...of para recorrer y renderizar cada alumno
  for (const alumno of lista) {
    const promedio   = calcularPromedio(alumno.notas);
    const condicion  = obtenerCondicion(promedio);
    const claseCard  = condicion === "Aprobado" ? "aprobado" : "desaprobado";
    const notasTexto = generarTextoNotas(alumno.notas);

    const card = document.createElement("div");
    card.className = `alumno-card ${claseCard}`;

    card.innerHTML = `
      <div>
        <div class="alumno-nombre">
          ${alumno.nombre}
          <span class="badge ${claseCard}">${condicion}</span>
        </div>
        <div class="alumno-meta">
          <span>Edad: ${alumno.edad}</span>
          <span class="alumno-notas">Notas: ${notasTexto}</span>
        </div>
      </div>
      <div>
        <div class="alumno-promedio ${claseCard}">${promedio.toFixed(1)}</div>
        <div class="alumno-actions">
          <button class="btn-danger" data-nombre="${alumno.nombre}">Eliminar</button>
        </div>
      </div>
    `;

    // Extra: eliminar alumno desde la interfaz
    card.querySelector(".btn-danger").addEventListener("click", () => {
      eliminarAlumno(alumno.nombre);
    });

    contenedor.appendChild(card);
  }
}


// ============================================================
// SECCIÓN 7 – Eventos
// ============================================================

/**
 * Maneja el envío del formulario:
 * lee datos → valida → crea alumno → agrega → limpia → renderiza
 */
document.getElementById("btn-agregar").addEventListener("click", () => {
  const nombre   = document.getElementById("nombre").value;
  const edadStr  = document.getElementById("edad").value;
  const notasStr = document.getElementById("notas").value;

  // Validar (Sección 3)
  const { valido, edad, notas } = validarFormulario(nombre, edadStr, notasStr);
  if (!valido) return;

  // Crear alumno (Sección 2)
  const alumno = crearAlumno(nombre.trim(), edad, notas);

  // Agregar al array (Sección 1)
  alumnos.push(alumno);

  // Limpiar formulario
  limpiarFormulario();

  // Volver a renderizar (Sección 6)
  renderizar();

  // Log en consola: inspección con for...in (Sección 5)
  console.log("Alumno agregado:", inspeccionarAlumno(alumno));
  console.log("¿Hay desaprobados?", hayDesaprobados());
  console.log("¿Todos aprobaron?", todosAprobaron());
});

/** Limpia todos los campos del formulario */
function limpiarFormulario() {
  document.getElementById("nombre").value  = "";
  document.getElementById("edad").value    = "";
  document.getElementById("notas").value   = "";
  document.getElementById("errores").innerHTML = "";
}

document.getElementById("btn-limpiar").addEventListener("click", limpiarFormulario);


// ============================================================
// EXTRAS OPCIONALES – Filtros y orden
// ============================================================

/** Maneja los botones del toolbar (filtrar y ordenar) */
document.querySelector(".toolbar").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.filtro) {
    // Actualizar filtro activo
    filtroActivo = btn.dataset.filtro;

    // Marcar botón activo visualmente
    document.querySelectorAll(".toolbar [data-filtro]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    renderizarLista();
  }

  if (btn.dataset.orden === "promedio") {
    // Alternar orden ascendente / descendente
    ordenAscendente = !ordenAscendente;
    btn.textContent = ordenAscendente ? "↕ Ordenar por promedio" : "↓ Mayor a menor";
    renderizarLista();
  }
});

/**
 * Elimina un alumno del array por nombre y vuelve a renderizar.
 * @param {string} nombre
 */
function eliminarAlumno(nombre) {
  const idx = alumnos.findIndex(a => a.nombre === nombre);
  if (idx !== -1) {
    alumnos.splice(idx, 1);
    renderizar();
  }
}



renderizar();