// PASO 1: Importar la conexión a la base de datos
const { pool } = require("../config/database");

const CAMPOS = "id, candidato_id, descripcion";


// PASO 2: Listar propuestas por candidato
// GET /api/propuestas/candidato/1

const listarPropuestas = async (req, res) => {
    try {
        // Obtener el ID del candidato
        const id = Number(req.params.id);

        // Validar el ID
        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: "El ID no puede ser negativo o cero",
            });
        }

        // Verificar si existe el candidato
        const [existe] = await pool.execute(
            "SELECT id FROM candidatos WHERE id = ?",
            [id]
        );

        if (existe.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El candidato no existe",
            });
        }

        // Consultar las propuestas del candidato
        const [propuestas] = await pool.execute(
            `SELECT ${CAMPOS} FROM propuestas
             WHERE candidato_id = ? ORDER BY id`,
            [id]
        );

        res.status(200).json({
            ok: true,
            total: propuestas.length,
            data: propuestas,
        });

    } catch (e) {
        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};


// PASO 3: Exportar las funciones
module.exports = {
    listarPropuestas,
};