// PASO 1: Importar la conexión a la base de datos
const { pool } = require("../config/database");

// Campos comunes de la tabla procesos
const CAMPOS = "id, objetivo, periodo_inicio, periodo_fin, fecha, hora_inicio, hora_fin, habilitado";


// PASO 2: Listar todos los procesos electorales
// API REST => GET /api/procesos

const listarProcesos = async (req, res) => {
    try {
        // Utilizamos query porque no enviamos parámetros
        const [procesos] = await pool.query(
            "SELECT * FROM procesos ORDER BY id"
        );

        // Enviamos los procesos encontrados
        res.status(200).json({
            ok: true,
            total: procesos.length,
            data: procesos,
        });

    } catch (e) {
        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};


// PASO 3: Obtener un proceso electoral por su ID
// API REST => GET /api/procesos/1

const obtenerProceso = async (req, res) => {
    try {
        // Obtener el ID enviado mediante la URL
        const id = Number(req.params.id);

        // Validar que el ID sea un número entero positivo
        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: "El ID no puede ser negativo o cero",
            });
        }

        // Utilizamos execute porque enviamos parámetros
        const [registro] = await pool.execute(
            ` SELECT ${CAMPOS} FROM procesos WHERE id = ?`,
            [id]
        );

        // Verificar si existe el proceso
        if (registro.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "No existe el proceso electoral",
            });
        }

        // Retornar el proceso encontrado
        res.status(200).json({
            ok: true,
            data: registro[0],
        });

    } catch (e) {
        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};


// PASO 4: Exportar las funciones para utilizarlas en routes
module.exports = {
    listarProcesos,
    obtenerProceso,
};