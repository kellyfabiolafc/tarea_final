// PASO 1: Obtener los elementos del HTML

const tablaTrabajadores = document.getElementById("tablaTrabajadores");
const totalTrabajadores = document.getElementById("totalTrabajadores");
const formTrabajador = document.getElementById("formTrabajador");
const dialogTrabajador = document.getElementById("dialogTrabajador");
const btnNuevo = document.getElementById("btnNuevo");
const btnCancelar = document.getElementById("btnCancelar");
const buscar = document.getElementById("buscar");

// Arreglo para almacenar los trabajadores

let trabajadores = [];

// PASO 2: Listar trabajadores desde la API

const listarTrabajadores = async () => {
  try {
    const respuesta = await fetch("/api/trabajadores");
    const resultado = await respuesta.json();

    if (!resultado.ok) {
      alert(resultado.message);
      return;
    }

    // Guardar los registros obtenidos

    trabajadores = resultado.data;

    // Mostrar los trabajadores en la tabla

    mostrarTrabajadores(trabajadores);
  } catch (e) {
    console.error(e);
    alert("Error al listar trabajadores");
  }
};

// PASO 3: Mostrar los trabajadores en la tabla

const mostrarTrabajadores = (datos) => {
  // Limpiar la tabla

  tablaTrabajadores.innerHTML = "";

  datos.forEach((trabajador) => {
    // Crear una fila

    const fila = document.createElement("tr");

    fila.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
        `;

    // Mostrar los datos del trabajador

    fila.children[0].textContent = trabajador.id;

    fila.children[1].textContent = trabajador.dni;

    fila.children[2].textContent = trabajador.apellidos;

    fila.children[3].textContent = trabajador.nombres;

    // Mostrar el género completo
    // Mostrar género
    fila.children[4].textContent = trabajador.genero || "Sin registrar";

    // Mostrar fecha de nacimiento
    fila.children[5].textContent = trabajador.fechanacimiento
      ? trabajador.fechanacimiento.slice(0, 10)
      : "Sin registrar";

    // Mostrar tipo de contrato
    fila.children[6].textContent = trabajador.tipocontrato || "Sin registrar";
    // Agregar la fila a la tabla

    tablaTrabajadores.appendChild(fila);
  });

  // Mostrar el total de trabajadores

  totalTrabajadores.textContent = `Total de trabajadores: ${datos.length}`;
};

// PASO 4: Buscar trabajadores

buscar.addEventListener("input", () => {
  const texto = buscar.value.toLowerCase();

  // Filtrar los trabajadores

  const encontrados = trabajadores.filter(
    (trabajador) =>
      trabajador.dni.includes(texto) ||
      trabajador.apellidos.toLowerCase().includes(texto) ||
      trabajador.nombres.toLowerCase().includes(texto),
  );

  mostrarTrabajadores(encontrados);
});

// PASO 5: Abrir el formulario

btnNuevo.addEventListener("click", () => {
  formTrabajador.reset();

  dialogTrabajador.showModal();
});

// PASO 6: Cerrar el formulario

btnCancelar.addEventListener("click", () => {
  dialogTrabajador.close();
});

// PASO 7: Registrar un trabajador

const crearTrabajador = async (event) => {
  // Evitar que se recargue la página

  event.preventDefault();

  try {
    // Obtener los datos del formulario

    const dni = document.getElementById("dni").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const nombres = document.getElementById("nombres").value.trim();
    const genero = document.getElementById("genero").value;
    const fechanacimiento = document.getElementById("fechanacimiento").value;
    const tipocontrato = document.getElementById("tipocontrato").value;

    // Crear el objeto trabajador

    const trabajador = {
      dni,
      apellidos,
      nombres,
      genero,
      fechanacimiento,
      tipocontrato,
    };

    // Consumir la API mediante POST

    const respuesta = await fetch("/api/trabajadores", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(trabajador),
    });

    const resultado = await respuesta.json();

    // Verificar si se registró correctamente

    if (!resultado.ok) {
      alert(resultado.message);
      return;
    }

    alert("Trabajador registrado correctamente");

    // Limpiar y cerrar el formulario

    formTrabajador.reset();

    dialogTrabajador.close();

    buscar.value = "";

    // Actualizar la tabla

    await listarTrabajadores();
  } catch (e) {
    console.error(e);
    alert("Error al registrar trabajador");
  }
};

// PASO 8: Detectar el envío del formulario

formTrabajador.addEventListener("submit", crearTrabajador);

// PASO 9: Listar trabajadores al iniciar la página

listarTrabajadores();
