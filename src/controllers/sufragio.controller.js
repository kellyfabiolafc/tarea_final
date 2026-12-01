// PASO 1: Importar la conexión a la base de datos
const { pool } = require("../config/database");


// PASO 2: Validar los campos necesarios para sufragar

const validarCampos = ({ dni, proceso_id } = {}) => {
    const errores = [];

    // Validar el DNI
    if (typeof dni !== "string" ||
        dni.length !== 8 ||
        !/^[0-9]+$/.test(dni))
        errores.push("El DNI debe contener 8 dígitos");

    // Validar el ID del proceso
    if (!Number.isSafeInteger(Number(proceso_id)) ||
        Number(proceso_id) <= 0)
        errores.push("El proceso electoral no es válido");

    return errores;
};


// PASO 3: Validar si el trabajador puede sufragar
// POST /api/sufragios/validar

const validarSufragio = async (req, res) => {
    try {
        // Validar los campos enviados
        const errores = validarCampos(req.body || {});

        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: "Verifique los datos solicitados",
                errores,
            });
        }

        const { dni, proceso_id } = req.body;

        // Buscar al trabajador mediante su DNI
        const [trabajador] = await pool.execute(
            "SELECT id, dni, apellidos, nombres FROM trabajadores WHERE dni = ?",
            [dni]
        );

        // Verificar si el DNI existe
        if (trabajador.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El DNI no está registrado",
            });
        }

        // Verificar si existe el proceso electoral
        const [proceso] = await pool.execute(
            "SELECT id, habilitado FROM procesos WHERE id = ?",
            [proceso_id]
        );

        if (proceso.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El proceso electoral no existe",
            });
        }

        // Verificar si el proceso está habilitado
        if (proceso[0].habilitado === 0) {
            return res.status(403).json({
                ok: false,
                message: "El proceso electoral está inhabilitado",
            });
        }

        // Verificar la fecha y horario de sufragio
        // CURDATE() devuelve la fecha actual
        // CURTIME() devuelve la hora actual
        const [horario] = await pool.execute(
            `SELECT id FROM procesos
             WHERE id = ?
             AND fecha = CURDATE()
             AND CURTIME() BETWEEN hora_inicio AND hora_fin`,
            [proceso_id]
        );

        if (horario.length === 0) {
            return res.status(403).json({
                ok: false,
                message: "Está fuera de la fecha u horario de votación",
            });
        }

        // Verificar si el trabajador ya sufragó
        const [existe] = await pool.execute(
            `SELECT id FROM sufragios
             WHERE proceso_id = ? AND trabajador_id = ?`,
            [proceso_id, trabajador[0].id]
        );

        if (existe.length > 0) {
            return res.status(409).json({
                ok: false,
                message: "Usted ya sufragó en este proceso",
            });
        }

        // Si llegamos hasta aquí, puede sufragar
        res.status(200).json({
            ok: true,
            message: "Puede realizar su sufragio",
            data: trabajador[0],
        });

    } catch (e) {
        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};


// PASO 4: Registrar el sufragio
// POST /api/sufragios

const crearSufragio = async (req, res) => {
    try {
        // Validar el DNI y proceso electoral
        const errores = validarCampos(req.body || {});

        // Obtener los datos enviados
        const { dni, proceso_id, candidato_id } = req.body || {};

        // Validar el candidato seleccionado
        if (!Number.isSafeInteger(Number(candidato_id)) ||
            Number(candidato_id) <= 0)
            errores.push("Seleccione un candidato válido");

        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: "Verifique los datos solicitados",
                errores,
            });
        }

        // Buscar al trabajador por su DNI
        const [trabajador] = await pool.execute(
            "SELECT id FROM trabajadores WHERE dni = ?",
            [dni]
        );

        if (trabajador.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El trabajador no existe",
            });
        }

        // Verificar si el proceso electoral existe
        const [proceso] = await pool.execute(
            "SELECT id, habilitado FROM procesos WHERE id = ?",
            [proceso_id]
        );

        if (proceso.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El proceso electoral no existe",
            });
        }

        // Verificar si está habilitado
        if (proceso[0].habilitado === 0) {
            return res.status(403).json({
                ok: false,
                message: "El proceso está inhabilitado",
            });
        }

        // Verificar fecha y horario
        const [horario] = await pool.execute(
            `SELECT id FROM procesos
             WHERE id = ?
             AND fecha = CURDATE()
             AND CURTIME() BETWEEN hora_inicio AND hora_fin`,
            [proceso_id]
        );

        if (horario.length === 0) {
            return res.status(403).json({
                ok: false,
                message: "Está fuera del horario de votación",
            });
        }

        // Verificar si el trabajador ya votó
        const [existe] = await pool.execute(
            `SELECT id FROM sufragios
             WHERE proceso_id = ? AND trabajador_id = ?`,
            [proceso_id, trabajador[0].id]
        );

        if (existe.length > 0) {
            return res.status(409).json({
                ok: false,
                message: "Usted ya sufragó en este proceso",
            });
        }

        // Verificar que el candidato pertenezca al proceso
        const [candidato] = await pool.execute(
            `SELECT id FROM candidatos
             WHERE id = ? AND proceso_id = ?`,
            [candidato_id, proceso_id]
        );

        if (candidato.length === 0) {
            return res.status(400).json({
                ok: false,
                message: "El candidato no pertenece al proceso",
            });
        }

        // Registrar el sufragio
        // Verificamos nuevamente el estado y horario
        // en la misma consulta que registra el voto
        const consulta = `
            INSERT INTO sufragios
            (proceso_id, trabajador_id, candidato_id)
            SELECT id, ?, ?
            FROM procesos
            WHERE id = ?
            AND habilitado = 1
            AND fecha = CURDATE()
            AND CURTIME() BETWEEN hora_inicio AND hora_fin
        `;

        const [registro] = await pool.execute(consulta, [
            trabajador[0].id,
            candidato_id,
            proceso_id,
        ]);

        // Verificar si se registró el voto
        if (registro.affectedRows === 0) {
            return res.status(403).json({
                ok: false,
                message: "El proceso electoral ya no está disponible",
            });
        }

        res.status(201).json({
            ok: true,
            id: registro.insertId,
            message: "Sufragio registrado correctamente",
        });

    } catch (e) {
        console.error(e);

        // Controlar intentos de registrar votos duplicados
        if (e.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                ok: false,
                message: "Usted ya sufragó en este proceso",
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};


// PASO 5: Exportar las funciones
module.exports = {
    validarSufragio,
    crearSufragio,
};