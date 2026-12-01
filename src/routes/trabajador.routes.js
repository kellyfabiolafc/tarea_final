// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las funciones del controlador
const {
    listarTrabajadores,obtenerTrabajador,
    crearTrabajador,
} = require("../controllers/trabajador.controller");

// PASO 3: Crear el router
const router = Router();

// PASO 4: Definir las rutas

// Listar todos los trabajadores
// GET /api/trabajadores
router.get("/", listarTrabajadores);

// Listar por id
// GET /api/trabajadores
router.get("/:id", obtenerTrabajador);

// Registrar un nuevo trabajador
// POST /api/trabajadores
router.post("/", crearTrabajador);

// PASO 5: Exportar el router
module.exports = router;