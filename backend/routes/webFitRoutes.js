const express = require("express");
const vendegekController = require("../controllers/vendegekController");
const edzestervController = require("../controllers/edzestervekController");
const etrendekController = require("../controllers/etrendekController");
const velemenyekController = require("../controllers/velemenyekController");
const csomagok_kapcsController = require("../controllers/csomagok_kapcsController");
const rendelesekController = require("../controllers/rendelesekController");

const router = express.Router();

// Vendégek táblához tartozó metódusok
router.get("/vendegek/:id", vendegekController.getEgyVendeg);
router.post("/vendegek/bejelentkezes", vendegekController.bejelentkezes);
router.post("/vendegek/uj_vendeg", vendegekController.postEgyVendeg);
router.put("/vendegek/modosit/:id", vendegekController.modifyEgyVendeg);

// Edzestervek
router.get("/edzestervek/leirasa", edzestervController.getMindEdzestervek);
router.get("/edzestervek/:tipus", edzestervController.getEgyEdzesterv);

// Etrendek
router.get("/etrendek/leirasa",etrendekController.getMindEtrend);
router.get("/etrendek/:tipus", etrendekController.getEgyEtrend);

// Velemenyek
router.get("/velemeny/mind", velemenyekController.getMindVelemeny);
router.post("/velemeny/uj_velemeny", velemenyekController.postEgyVelemeny);

// Csomagok_kapcs
router.get("/csomagok", csomagok_kapcsController.getMindCsomagok);

// Rendelesek
router.get("/rendelesek/:id", rendelesekController.getEgyRendeles);
router.post("/rendelesek/uj_rendeles", rendelesekController.postEgyRendeles);
router.post("/rendelesek/szamlazz_webhook", rendelesekController.szamlazzWebhook);

module.exports = router;