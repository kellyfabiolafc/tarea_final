// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las funciones del controlador
const {
    validarSufragio,
    crearSufragio,
} = require("../controllers/sufragio.controller");

// PASO 3: Crear el router
const router = Router();

// PASO 4: Definir las rutas

// Validar si el trabajador puede sufragar
// POST /api/sufragios/validar
router.post("/validar", validarSufragio);

// Registrar el sufragio del trabajador
// POST /api/sufragios
router.post("/", crearSufragio);

// PASO 5: Exportar el router
module.exports = router;