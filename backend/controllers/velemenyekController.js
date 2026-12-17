const velemenyekModel = require("../models/velemenyekModel");

// Az összes vélemény lekérdezése
const getMindVelemeny = async (req, res) => {
    try {
        const velemeny = await velemenyekModel.getAllVelemeny();

        if (!velemeny) {
            return res.status(404).json({ uzenet: "A vélemény nem található!" });
        }
        
        return res.status(200).json(velemeny);

    } catch (error) {
        console.error("Hiba a vélemény lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

// Az új vélemény felvitele az adatbázisba
const postEgyVelemeny = async (req, res) => {
    try {
        const { felhasznalo_id, velemeny } = req.body || {};

        if (!felhasznalo_id || !velemeny || velemeny.trim() === "") {
            return res.status(400).json({ uzenet: "A felhasználó azonosító és a vélemény megadása kötelező!" });
        }

        const ujVelemeny = await velemenyekModel.postOneVelemeny(
            felhasznalo_id,
            velemeny.trim()
        );

        return res.status(201).json({
            uzenet: "Sikeres vélemény beküldés!",
            adatok: ujVelemeny
        });

    } catch (error) {
        if (error.message === "A felhasznalo nem található") {
            return res.status(404).json({ uzenet: "A megadott felhasználó nem található!" });
        }
        console.error("Hiba a vélemény feltöltésekor:", error)   ;
        return res.status(500).json({ uzenet: "Szerverhiba történt."});
    }
};

module.exports = {
    getMindVelemeny,
    postEgyVelemeny
}