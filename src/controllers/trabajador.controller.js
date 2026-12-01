// PASO 1: Importar la conexión a la base de datos
const { pool } = require("../config/database");

const CAMPOS = "id, dni, apellidos, nombres";


// PASO 2: Validar los campos del trabajador

const validarCampos = ({ dni, apellidos, nombres } = {}) => {
    const errores = [];

    // Validar el DNI
    if (typeof dni !== "string" ||
        dni.length !== 8 ||
        !/^[0-9]+$/.test(dni))
        errores.push("El DNI debe contener 8 dígitos");

    // Validar los apellidos
    if (typeof apellidos !== "string" ||
        apellidos.trim() === "" ||
        apellidos.length > 100)
        errores.push("Verifique los apellidos");

    // Validar los nombres
    if (typeof nombres !== "string" ||
        nombres.trim() === "" ||
        nombres.length > 100)
        errores.push("Verifique los nombres");

    // Retornar todos los errores encontrados
    return errores;
};


// PASO 3: Listar trabajadores
// GET /api/trabajadores

const listarTrabajadores = async (req, res) => {
    try {
        const [trabajadores] = await pool.query(
            `SELECT ${CAMPOS} FROM trabajadores ORDER BY id`
        );

        res.status(200).json({
            ok: true,
            total: trabajadores.length,
            data: trabajadores,
        });

    } catch (e) {
        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};


// PASO 4: Registrar un trabajador
// POST /api/trabajadores

const crearTrabajador = async (req, res) => {
    try {
        // Validar los datos enviados desde el formulario
        const errores = validarCampos(req.body || {});

        if (errores.length > 0) {
            return res.status(400).json({
                ok: false,
                message: "Verifique los datos solicitados",
                errores,
            });
        }

        // Obtener los datos a registrar
        const { dni, apellidos, nombres } = req.body;

        // Verificar si el DNI ya existe
        const [existe] = await pool.execute(
            "SELECT id FROM trabajadores WHERE dni = ?",
            [dni]
        );

        if (existe.length > 0) {
            return res.status(409).json({
                ok: false,
                message: "El DNI ya está registrado",
            });
        }

        // Registrar al trabajador
        const consulta =
            "INSERT INTO trabajadores (dni, apellidos, nombres) VALUES (?, ?, ?)";

        const [registro] = await pool.execute(consulta, [
            dni,
            apellidos.trim(),
            nombres.trim(),
        ]);

        res.status(201).json({
            ok: true,
            id: registro.insertId,
            message: "Trabajador registrado correctamente",
        });

    } catch (e) {
        console.error(e);

        // Controlar DNI duplicados
        if (e.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                ok: false,
                message: "El DNI ya está registrado",
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error interno en el servidor",
        });
    }
};

// Obtener un trabajador mediante su ID
const obtenerTrabajador = async (req, res) => {
    try {
        // Obtener el ID enviado mediante la URL
        const id = Number(req.params.id);

        // Validar el ID
        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                ok: false,
                message: "El ID no puede ser negativo o cero",
            });
        }

        // Buscar al trabajador
        const [registro] = await pool.execute(
            "SELECT * FROM trabajadores WHERE id = ?",
            [id]
        );

        // Verificar si existe el trabajador
        if (registro.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "No existe el trabajador",
            });
        }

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
// PASO 5: Exportar las funciones
module.exports = {
    listarTrabajadores,
    obtenerTrabajador,
    crearTrabajador,
};