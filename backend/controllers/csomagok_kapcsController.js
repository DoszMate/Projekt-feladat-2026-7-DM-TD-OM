const csomagok_kapcsModel = require("../models/csomagok_kapcsModel");

// Az összes csomag megnevezése és aktuális árának lekérdezése
const getMindCsomagok = async (req, res) => {
    try {
        const csomagok = await csomagok_kapcsModel.getAllCsomagok();
        
        return res.status(200).json(csomagok);

    } catch (error) {
        console.error("Hiba a csomagok lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

module.exports = {
    getMindCsomagok
}