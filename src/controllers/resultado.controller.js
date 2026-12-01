// PASO 1: Importar la conexión a la base de datos
const { pool } = require("../config/database");


// PASO 2: Listar resultados por proceso electoral
// GET /api/resultados/1

const listarResultados = async (req, res) => {
    try {
        // Obtener el ID del proceso
        const id = Number(req.params.id);

        // Validar el ID
        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: "El ID no puede ser negativo o cero",
            });
        }

        // Verificar si existe el proceso electoral
        const [existe] = await pool.execute(
            "SELECT id FROM procesos WHERE id = ?",
            [id]
        );

        if (existe.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El proceso electoral no existe",
            });
        }

        // Consultar los resultados
        // INNER JOIN: Obtener los nombres del candidato
        // LEFT JOIN: Mostrar candidatos sin votos
        // COUNT: Contar los sufragios
        // GROUP BY: Agrupar por candidato
        // ORDER BY: Ordenar los resultados

        const consulta = `
            SELECT
                c.id,
                t.apellidos,
                t.nombres,
                c.slogan,
                COUNT(s.id) AS votos
            FROM candidatos c
            INNER JOIN trabajadores t
                ON c.trabajador_id = t.id
            LEFT JOIN sufragios s
                ON c.id = s.candidato_id
                AND c.proceso_id = s.proceso_id
            WHERE c.proceso_id = ?
            GROUP BY
                c.id,
                t.apellidos,
                t.nombres,
                c.slogan
            ORDER BY votos DESC, c.id ASC
        `;

        const [resultados] = await pool.execute(
            consulta,
            [id]
        );

        // Enviar los resultados obtenidos
        res.status(200).json({
            ok: true,
            total: resultados.length,
            data: resultados,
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
    listarResultados,
};