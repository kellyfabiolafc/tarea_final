const { pool } = require("../config/database");

// PASO 1: Definir los campos de la tabla

const CAMPOS = "id, dni, apellidos, nombres, genero, fechanacimiento, tipocontrato";


// PASO 2: Listar todos los trabajadores

const listarTrabajadores = async (req, res) => {
    try {

        const [rows] = await pool.query(`
            SELECT
                id,
                dni,
                apellidos,
                nombres,
                genero,
                fechanacimiento,
                tipocontrato
            FROM trabajadores
            ORDER BY id
        `);

        console.log(rows[0]);

        res.json({
            ok: true,
            total: rows.length,
            data: rows
        });

    } catch (e) {

        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error al listar trabajadores"
        });

    }
};


// PASO 3: Obtener un trabajador por ID

const obtenerTrabajador = async (req, res) => {

    try {

        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {

            return res.status(400).json({
                ok: false,
                message: "ID inválido"
            });

        }

        const [rows] = await pool.execute(
          ` SELECT ${CAMPOS} FROM trabajadores WHERE id = ?` ,
            [id]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                ok: false,
                message: "Trabajador no encontrado"
            });

        }

        res.json({
            ok: true,
            data: rows[0]
        });

    } catch (e) {

        console.error(e);

        res.status(500).json({
            ok: false,
            message: "Error al obtener trabajador"
        });

    }

};


// PASO 4: Crear un nuevo trabajador

const crearTrabajador = async (req, res) => {

    try {

        // Obtener los datos enviados desde el formulario

        const {
            dni,
            apellidos,
            nombres,
            genero,
            fechanacimiento,
            tipocontrato
        } = req.body;


        // Validar los campos obligatorios

        if (!dni || !apellidos || !nombres ||
            !genero || !fechanacimiento || !tipocontrato) {

            return res.status(400).json({
                ok: false,
                message: "Todos los campos son obligatorios"
            });

        }


        // Validar el DNI

        if (typeof dni !== "string" || !/^[0-9]{8}$/.test(dni)) {

            return res.status(400).json({
                ok: false,
                message: "El DNI debe tener 8 dígitos"
            });

        }


        // Validar nombres y apellidos

        if (typeof nombres !== "string" ||
            typeof apellidos !== "string" ||
            !nombres.trim() ||
            !apellidos.trim() ||
            nombres.length > 100 ||
            apellidos.length > 100) {

            return res.status(400).json({
                ok: false,
                message: "Nombres o apellidos inválidos"
            });

        }


        // Validar el género

        if (genero !== "M" && genero !== "F") {

            return res.status(400).json({
                ok: false,
                message: "El género debe ser M o F"
            });

        }


        // Validar el tipo de contrato

        if (tipocontrato !== "directo" &&
            tipocontrato !== "tercero") {

            return res.status(400).json({
                ok: false,
                message: "Tipo de contrato inválido"
            });

        }


        // Validar la fecha de nacimiento

        const fecha = new Date(fechanacimiento);

        if (typeof fechanacimiento !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(fechanacimiento) ||
            isNaN(fecha.getTime()) ||
            fecha.toISOString().slice(0, 10) !== fechanacimiento ||
            fecha > new Date()) {

            return res.status(400).json({
                ok: false,
                message: "Fecha de nacimiento inválida"
            });

        }


        // Verificar si el DNI ya está registrado

        const [trabajadores] = await pool.execute(
            "SELECT id FROM trabajadores WHERE dni = ?",
            [dni]
        );

        if (trabajadores.length > 0) {

            return res.status(409).json({
                ok: false,
                message: "El DNI ya está registrado"
            });

        }


        // Insertar el nuevo trabajador

        const [resultado] = await pool.execute(

            `INSERT INTO trabajadores
            (dni, apellidos, nombres, genero,
            fechanacimiento, tipocontrato)
            VALUES (?, ?, ?, ?, ?, ?)`,

            [
                dni,
                apellidos.trim(),
                nombres.trim(),
                genero,
                fechanacimiento,
                tipocontrato
            ]

        );


        // Mostrar mensaje de éxito

        res.status(201).json({
            ok: true,
            message: "Trabajador registrado correctamente",
            data: {
                id: resultado.insertId,
                dni,
                apellidos: apellidos.trim(),
                nombres: nombres.trim(),
                genero,
                fechanacimiento,
                tipocontrato
            }
        });

    } catch (e) {

        console.error(e);

        if (e.code === "ER_DUP_ENTRY") {

            return res.status(409).json({
                ok: false,
                message: "El DNI ya está registrado"
            });

        }

        res.status(500).json({
            ok: false,
            message: "Error al registrar trabajador"
        });

    }

};


// PASO 5: Exportar las funciones

module.exports = {
    listarTrabajadores,
    obtenerTrabajador,
    crearTrabajador
};