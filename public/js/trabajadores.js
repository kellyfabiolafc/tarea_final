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

        // Mostrar los trabajadores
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

    datos.forEach(trabajador => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
        `;

        fila.children[0].textContent = trabajador.id;
        fila.children[1].textContent = trabajador.dni;
        fila.children[2].textContent = trabajador.apellidos;
        fila.children[3].textContent = trabajador.nombres;

        tablaTrabajadores.appendChild(fila);

    });

    totalTrabajadores.textContent =
       `Total de trabajadores: ${datos.length}` ;

};


// PASO 4: Buscar trabajadores

buscar.addEventListener("input", () => {

    const texto = buscar.value.toLowerCase();

    // Filtrar los trabajadores
    const encontrados = trabajadores.filter(trabajador =>

        trabajador.dni.includes(texto) ||
        trabajador.apellidos.toLowerCase().includes(texto) ||
        trabajador.nombres.toLowerCase().includes(texto)

    );

    mostrarTrabajadores(encontrados);

});


// PASO 5: Abrir el formulario de registro

btnNuevo.addEventListener("click", () => {

    formTrabajador.reset();
    dialogTrabajador.showModal();

});


// PASO 6: Cerrar el formulario

btnCancelar.addEventListener("click", () => {

    dialogTrabajador.close();

});


// PASO 7: Registrar trabajador

const crearTrabajador = async (event) => {

    // Evitar que la página se recargue
    event.preventDefault();

    try {

        // Obtener los valores del formulario
        const dni = document.getElementById("dni").value.trim();
        const apellidos = document.getElementById("apellidos").value.trim();
        const nombres = document.getElementById("nombres").value.trim();

        // Crear el objeto que enviaremos
        const trabajador = {
            dni,
            apellidos,
            nombres
        };

        // Consumir la API mediante POST
        const respuesta = await fetch("/api/trabajadores", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(trabajador)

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

        // Actualizar los registros de la tabla
        await listarTrabajadores();

    } catch (e) {
        console.error(e);
        alert("Error al registrar trabajador");
    }

};


// PASO 8: Detectar el envío del formulario

formTrabajador.addEventListener("submit", crearTrabajador);


// PASO 9: Listar trabajadores al iniciar

listarTrabajadores();