const express = require("express");
const vendegekController = require("../controllers/vendegekController");
const edzestervController = require("../controllers/edzestervekController");
const etrendekController = require("../controllers/etrendekController");
const velemenyekController = require("../controllers/velemenyekController");

const router = express.Router();

// Vendégek táblához tartozó metódusok
router.get("/vendegek/:id", vendegekController.getEgyVendeg);
router.post("/vendegek/uj_vendeg", vendegekController.postEgyVendeg);
router.put("/vendegek/modosit/:id", vendegekController.modifyEgyVendeg);

// Edzestervek
router.get("/edzestervek/:id", edzestervController.getEgyEdzesterv);

// Etrendek
router.get("/etrendek/:id", etrendekController.getEgyEtrend);

// Velemenyek
router.get("/velemeny/:id", velemenyekController.getEgyVelemeny);
router.post("/velemeny/uj_velemeny", velemenyekController.postEgyVelemeny);

// Csomagok_kapcs

// Rendelesek

module.exports = router;