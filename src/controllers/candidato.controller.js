// PASO 1: Importar la conexión a la base de datos
const { pool } = require("../config/database");


// PASO 2: Listar candidatos por proceso electoral
// GET /api/candidatos/proceso/1

const listarCandidatos = async (req, res) => {
    try {
        // Obtener el ID del proceso electoral
        const id = Number(req.params.id);

        // Validar el ID
        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: "El ID no puede ser negativo o cero",
            });
        }

        // Verificar si existe el proceso
        const [existe] = await pool.execute(
            "SELECT id FROM procesos WHERE id = ?",
            [id]
        );

        if (existe.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El proceso no existe",
            });
        }

        // Relacionar candidatos con trabajadores
        // INNER JOIN permite obtener nombres y apellidos

        const consulta = `
            SELECT
                c.id,
                c.proceso_id,
                c.trabajador_id,
                t.apellidos,
                t.nombres,
                c.slogan
            FROM candidatos c
            INNER JOIN trabajadores t
                ON c.trabajador_id = t.id
            WHERE c.proceso_id = ?
            ORDER BY c.id
        `;

        const [candidatos] = await pool.execute(
            consulta,
            [id]
        );

        // Mostrar candidatos del proceso seleccionado
        res.status(200).json({
            ok: true,
            total: candidatos.length,
            data: candidatos,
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
    listarCandidatos,
};