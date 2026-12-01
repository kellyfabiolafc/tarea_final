// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las funciones del controlador
const {
    listarResultados,
} = require("../controllers/resultado.controller");

// PASO 3: Crear el router
const router = Router();

// PASO 4: Definir las rutas

// Listar los resultados de un proceso electoral
// El ID representa al proceso electoral
// GET /api/resultados/1
router.get("/:id", listarResultados);

// PASO 5: Exportar el router
module.exports = router;