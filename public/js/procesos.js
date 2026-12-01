// PASO 1: Obtener los elementos del HTML

const tablaProcesos = document.getElementById("tablaProcesos");
const listaCandidatos = document.getElementById("listaCandidatos");
const tituloCandidatos = document.getElementById("tituloCandidatos");


// PASO 2: Listar los procesos electorales

const listarProcesos = async () => {
    try {

        // Consumir la API de procesos
        const respuesta = await fetch("/api/procesos");
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarError(resultado.message);
            return;
        }

        tablaProcesos.innerHTML = "";

        // Recorrer los procesos registrados
        resultado.data.forEach(proceso => {

            const estado = proceso.habilitado
                ? "Habilitado"
                : "Inhabilitado";

            const color = proceso.habilitado
                ? "text-success"
                : "text-danger";

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td class="${color} fw-bold"></td>
                <td>
                    <button class="btn btn-outline-primary btn-sm">
                        <i class="bi bi-eye"></i>
                        Ver
                    </button>
                </td>
            `;

            // Mostrar los datos del proceso
            fila.children[0].textContent = proceso.id;
            fila.children[1].textContent = proceso.objetivo;
            fila.children[2].textContent = proceso.periodo_inicio.slice(0, 10);
            fila.children[3].textContent = proceso.periodo_fin.slice(0, 10);
            fila.children[4].textContent = proceso.fecha.slice(0, 10);
            fila.children[5].textContent = proceso.hora_inicio;
            fila.children[6].textContent = proceso.hora_fin;
            fila.children[7].textContent = estado;

            // Mostrar los candidatos al presionar Ver
            fila.querySelector("button").addEventListener("click", () => {
                listarCandidatos(proceso.id, proceso.objetivo);
            });

            tablaProcesos.appendChild(fila);

        });

    } catch (e) {
        console.error(e);
        mostrarError("Error al listar procesos");
    }
};


// PASO 3: Listar candidatos del proceso seleccionado

const listarCandidatos = async (id, objetivo) => {
    try {

        tituloCandidatos.textContent = objetivo;
        listaCandidatos.innerHTML = "";

        // Consumir la API de candidatos
        const respuesta = await fetch(`/api/candidatos/proceso/${id}`);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarError(resultado.message);
            return;
        }

        // Recorrer los candidatos
        for (const candidato of resultado.data) {

            // Obtener las propuestas de cada candidato
            const respuestaPropuestas = await fetch(
               `/api/propuestas/candidato/${candidato.id}` 
            );

            const propuestas = await respuestaPropuestas.json();

            // Crear una tarjeta Bootstrap
            const columna = document.createElement("div");

            columna.className = "md:col-4 col-12";

            columna.innerHTML = `
                <div class="card h-100">

                    <div class="card-body">

                        <h5 class="nombre"></h5>

                        <p class="slogan fw-bold text-primary"></p>

                        <hr>

                        <h6>Propuestas</h6>

                        <ul class="propuestas"></ul>

                    </div>

                </div>
            `;

            columna.querySelector(".nombre").textContent =
                candidato.nombres + " " + candidato.apellidos;

            columna.querySelector(".slogan").textContent =
                candidato.slogan;

            // Mostrar las propuestas del candidato
            if (propuestas.ok) {

                propuestas.data.forEach(propuesta => {

                    const elemento = document.createElement("li");

                    elemento.textContent = propuesta.descripcion;

                    columna.querySelector(".propuestas")
                        .appendChild(elemento);

                });
            }

            listaCandidatos.appendChild(columna);

        }

    } catch (e) {
        console.error(e);
        mostrarError("Error al listar candidatos");
    }
};


// PASO 4: Ejecutar al iniciar la página

listarProcesos();