// PASO 1: Obtener los elementos del HTML

const procesos = document.getElementById("procesos");
const tablaResultados = document.getElementById("tablaResultados");
const totalVotos = document.getElementById("totalVotos");


// PASO 2: Cargar los procesos en el select

const listarProcesos = async () => {

    try {

        const respuesta = await fetch("/api/procesos");
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarError(resultado.message);
            return;
        }

        resultado.data.forEach(proceso => {

            const opcion = document.createElement("option");

            opcion.value = proceso.id;
            opcion.textContent = proceso.objetivo;

            procesos.appendChild(opcion);

        });

    } catch (e) {
        console.error(e);
        mostrarError("Error al listar procesos");
    }

};


// PASO 3: Listar los resultados del proceso seleccionado

const listarResultados = async () => {

    try {

        // Obtener el ID del proceso seleccionado
        const id = procesos.value;

        // Limpiar la tabla
        tablaResultados.innerHTML = "";
        totalVotos.textContent = "";

        // Verificar si se seleccionó un proceso
        if (id === "") {

            tablaResultados.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">
                        Seleccione un proceso electoral
                    </td>
                </tr>
            `;

            return;
        }

        // Consumir la API de resultados
        const respuesta = await fetch(`/api/resultados/${id}`);
        const resultado = await respuesta.json();

        if (!resultado.ok) {
            mostrarError(resultado.message);
            return;
        }

        // Variable para acumular los votos
        let total = 0;

        // Recorrer los candidatos encontrados
        resultado.data.forEach(candidato => {

            // Crear una fila
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td class="text-center fw-bold"></td>
            `;

            // Mostrar los datos del candidato
            fila.children[0].textContent = candidato.id;
            fila.children[1].textContent = candidato.apellidos;
            fila.children[2].textContent = candidato.nombres;
            fila.children[3].textContent = candidato.slogan;
            fila.children[4].textContent = candidato.votos;

            tablaResultados.appendChild(fila);

            // Acumular la cantidad de votos
            total += Number(candidato.votos);

        });

        // Mostrar el total de votos
        totalVotos.textContent = `Total de votos: ${total}`;

    } catch (e) {
        console.error(e);
        mostrarError("Error al listar resultados");
    }

};


// PASO 4: Detectar el cambio del select

procesos.addEventListener("change", listarResultados);


// PASO 5: Cargar los procesos al iniciar la página

listarProcesos();