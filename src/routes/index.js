// PASO 1: Importar Router de Express
const { Router } = require("express");

// PASO 2: Importar las rutas de cada entidad
const procesoRoutes = require("./proceso.routes");
const trabajadorRoutes = require("./trabajador.routes");
const candidatoRoutes = require("./candidato.routes");
const propuestaRoutes = require("./propuesta.routes");
const sufragioRoutes = require("./sufragio.routes");
const resultadoRoutes = require("./resultado.routes");

// PASO 3: Crear el router principal
const router = Router();

// PASO 4: Definir las rutas principales de la API
router.use("/procesos", procesoRoutes);
router.use("/trabajadores", trabajadorRoutes);
router.use("/candidatos", candidatoRoutes);
router.use("/propuestas", propuestaRoutes);
router.use("/sufragios", sufragioRoutes);
router.use("/resultados", resultadoRoutes);

// PASO 5: Exportar el router principal
// Será utilizado desde app.js
module.exports = router;