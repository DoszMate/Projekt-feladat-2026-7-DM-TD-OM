const express = require("express");
const vendegekController = require("../controllers/vendegekController");

const router = express.Router();

router.get("/:id", vendegekController.getEgyVendeg);
router.post("/feltolt", vendegekController.postEgyVendeg);
router.put("/modosit/:id", vendegekController.modifyEgyVendeg);

module.exports = router;