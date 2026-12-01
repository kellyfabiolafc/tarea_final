// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las funciones del controlador
const {
    listarCandidatos,
} = require("../controllers/candidato.controller");

// PASO 3: Crear el router
const router = Router();

// PASO 4: Definir las rutas

// Listar candidatos por proceso electoral
// El ID representa al proceso electoral
// GET /api/candidatos/proceso/1
router.get("/proceso/:id", listarCandidatos);

// PASO 5: Exportar el router
module.exports = router;