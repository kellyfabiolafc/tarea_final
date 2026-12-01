// PASO 1: Obtener los elementos del HTML

const procesos = document.getElementById("procesos");
const dni = document.getElementById("dni");
const formValidar = document.getElementById("formValidar");
const mensaje = document.getElementById("mensaje");
const listaCandidatos = document.getElementById("listaCandidatos");

// Variables para guardar los datos validados
let dniValidado = "";
let procesoValidado = "";
let registrandoVoto = false;


// PASO 2: Listar los procesos electorales

const listarProcesos = async () => {
    try {

        const respuesta = await fetch("/api/procesos");
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarError(resultado.message);
            return;
        }

        // Llenar el select
        resultado.data.forEach(proceso => {

            const opcion = document.createElement("option");

            opcion.value = proceso.id;
            opcion.textContent = proceso.objetivo;

            // Verificar si el proceso está inhabilitado
            if (Number(proceso.habilitado) === 0) {

                opcion.disabled = true;
                opcion.textContent += " (Inhabilitado)";

            }

            procesos.appendChild(opcion);

        });

    } catch (e) {
        console.error(e);
        mostrarError("Error al listar procesos");
    }
};


// PASO 3: Mostrar mensajes

const mostrarMensaje = (texto, tipo) => {

    mensaje.className = `alert alert-${tipo}`;
    mensaje.textContent = texto;

};


// PASO 4: Limpiar la validación anterior

const limpiarValidacion = () => {

    dniValidado = "";
    procesoValidado = "";

    listaCandidatos.innerHTML = "";
    mensaje.innerHTML = "";
    mensaje.className = "";

};

// Si cambia el DNI o proceso, se debe validar nuevamente
dni.addEventListener("input", limpiarValidacion);
procesos.addEventListener("change", limpiarValidacion);


// PASO 5: Validar el DNI del trabajador

const validarSufragio = async (event) => {

    event.preventDefault();

    if (registrandoVoto) return;

    limpiarValidacion();

    try {

        // Obtener los datos del formulario
        const datos = {
            dni: dni.value.trim(),
            proceso_id: Number(procesos.value)
        };

        // Consumir la API para validar el sufragio
        const respuesta = await fetch("/api/sufragios/validar", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });

        const resultado = await respuesta.json();

        // Comprobar que no cambiaron los datos
        if (dni.value.trim() !== datos.dni ||
            Number(procesos.value) !== datos.proceso_id) {
            return;
        }

        // Verificar si puede sufragar
        if (!resultado.ok) {

            mostrarMensaje(resultado.message, "danger");
            return;

        }

        // Guardar los datos validados
        dniValidado = datos.dni;
        procesoValidado = datos.proceso_id;

        // Mostrar el nombre del trabajador
        mostrarMensaje(
            `Bienvenido(a), ${resultado.data.nombres}. Seleccione un candidato.`,
            "success"
        );

        // Mostrar los candidatos
        await listarCandidatos();

    } catch (e) {
        console.error(e);
        mostrarMensaje("Error al validar el DNI", "danger");
    }

};


// PASO 6: Mostrar los candidatos del proceso

const listarCandidatos = async () => {
    try {

        const documento = dniValidado;
        const proceso = procesoValidado;

        // Obtener los candidatos
        const respuesta = await fetch(
          `/api/candidatos/proceso/${proceso}`
        );

        const resultado = await respuesta.json();

        // Verificar que la validación siga vigente
        if (documento !== dniValidado ||
            proceso !== procesoValidado) {
            return;
        }

        if (!resultado.ok) {
            mostrarMensaje(resultado.message, "danger");
            return;
        }

        listaCandidatos.innerHTML = "";

        // Recorrer los candidatos
        for (const candidato of resultado.data) {

            // Obtener las propuestas del candidato
            const respuestaPropuestas = await fetch(
              `/api/propuestas/candidato/${candidato.id}` 
            );

            const propuestas = await respuestaPropuestas.json();

            if (documento !== dniValidado ||
                proceso !== procesoValidado) {
                return;
            }

            // Crear una tarjeta para cada candidato
            const columna = document.createElement("div");

            columna.className = "md:col-4 col-12";

            columna.innerHTML = `
                <div class="card h-100">

                    <div class="card-body">

                        <div class="text-center mb-3">

                            <i class="bi bi-person-circle fs-1"></i>

                            <h5 class="nombre"></h5>

                            <p class="slogan fw-bold text-primary"></p>

                        </div>

                        <hr>

                        <h6>Propuestas:</h6>

                        <ul class="propuestas"></ul>

                        <button class="btn btn-success w-100">

                            <i class="bi bi-check-circle"></i>
                            Votar

                        </button>

                    </div>

                </div>
            `;

            // Mostrar nombres y apellidos
            columna.querySelector(".nombre").textContent =
                candidato.nombres + " " + candidato.apellidos;

            // Mostrar slogan
            columna.querySelector(".slogan").textContent =
                candidato.slogan;

            // Mostrar propuestas referenciales
            if (propuestas.ok) {

                propuestas.data.forEach(propuesta => {

                    const elemento = document.createElement("li");

                    elemento.textContent = propuesta.descripcion;

                    columna.querySelector(".propuestas")
                        .appendChild(elemento);

                });

            }

            // Detectar el clic en el botón votar
            columna.querySelector("button")
                .addEventListener("click", () => {

                    registrarSufragio(candidato);

                });

            listaCandidatos.appendChild(columna);

        }

        if (resultado.data.length === 0) {
            mostrarMensaje("No existen candidatos registrados", "warning");
        }

    } catch (e) {
        console.error(e);
        mostrarMensaje("Error al listar candidatos", "danger");
    }

};


// PASO 7: Registrar el sufragio

const registrarSufragio = async (candidato) => {

    // Verificar que exista una validación previa
    if (!dniValidado || !procesoValidado || registrandoVoto) {
        return;
    }

    // Solicitar confirmación al trabajador
    const confirmar = await mostrarAviso(
        "Confirmar sufragio",
       `¿Está seguro de votar por ${candidato.nombres} ${candidato.apellidos}? Una vez registrado, no podrá modificar su voto.`, "confirmar" 
    );

    // Si cancela, no se registra el voto
    if (!confirmar || !dniValidado || !procesoValidado || registrandoVoto) return;

    registrandoVoto = true;

    // Deshabilitar los controles durante el registro
    dni.disabled = true;
    procesos.disabled = true;

    const botones = document.querySelectorAll("main button");

    botones.forEach(boton => boton.disabled = true);

    try {

        // Crear el objeto con los datos del voto
        const sufragio = {
            dni: dniValidado,
            proceso_id: procesoValidado,
            candidato_id: candidato.id
        };

        // Enviar los datos mediante POST
        const respuesta = await fetch("/api/sufragios", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(sufragio)

        });

        const resultado = await respuesta.json();

        // Verificar si el sufragio fue registrado
        if (!resultado.ok) {

            limpiarValidacion();
            mostrarMensaje(resultado.message, "danger");
            return;

        }

        // Limpiar el formulario
        formValidar.reset();

        // Eliminar la validación anterior
        limpiarValidacion();

        // Mostrar mensaje de éxito
        mostrarExito(
            "¡Voto registrado!",
            "Su sufragio ha sido registrado correctamente. Gracias por participar."
        );

    } catch (e) {

        console.error(e);

        mostrarMensaje(
            "Error al registrar el sufragio. Verifique antes de volver a votar.",
            "danger"
        );

    } finally {

        registrandoVoto = false;

        dni.disabled = false;
        procesos.disabled = false;

        botones.forEach(boton => boton.disabled = false);

    }

};


// PASO 8: Detectar el envío del formulario

formValidar.addEventListener("submit", validarSufragio);


// PASO 9: Listar procesos al iniciar la página

listarProcesos();