const express = require("express");
const vendegekController = require("../controllers/vendegekController");

const router = express.Router();

// Vendégek táblához tartozó metódusok
router.get("/:id", vendegekController.getEgyVendeg);
router.post("/feltolt", vendegekController.postEgyVendeg);
router.put("/modosit/:id", vendegekController.modifyEgyVendeg);

// Edzestervek

// Etrendek

// Velemenyek

// Csomagok_kapcs

// Rendelesek

module.exports = router;