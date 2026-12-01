// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las funciones del controlador
const {
    listarProcesos,
    obtenerProceso,
} = require("../controllers/proceso.controller");

// PASO 3: Crear el router
const router = Router();

// PASO 4: Definir las rutas

// Listar todos los procesos electorales
// GET /api/procesos
router.get("/", listarProcesos);

// Obtener un proceso por su ID
// GET /api/procesos/1
router.get("/:id", obtenerProceso);

// PASO 5: Exportar el router
module.exports = router;