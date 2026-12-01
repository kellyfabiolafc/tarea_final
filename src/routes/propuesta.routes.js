// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las funciones del controlador
const {
    listarPropuestas,
} = require("../controllers/propuesta.controller");

// PASO 3: Crear el router
const router = Router();

// PASO 4: Definir las rutas

// Listar las propuestas de un candidato
// El ID representa al candidato
// GET /api/propuestas/candidato/1
router.get("/candidato/:id", listarPropuestas);

// PASO 5: Exportar el router
module.exports = router;