const velemenyekModel = require("../models/velemenyekModel");

const getEgyVelemeny = async (req, res) => {
    try {
        const velemeny = await velemenyekModel.getOneVelemeny(req.params.id);

        if (!velemeny) {
            return res.status(404).json({ uzenet: "A vélemény nem található!" });
        }
        
        return res.status(200).json(velemeny);

    } catch (error) {
        console.error("Hiba a vélemény lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

const postEgyVelemeny = async (req, res) => {
    try {
        const { felhasznalo_id, szerzo_nev, velemeny } = req.body || {};

        if (!felhasznalo_id || !szerzo_nev || !velemeny) {
            return res.status(400).json({ uzenet: "Minden kötelező mezőt ki kell tölteni!" });
        }

        const ujVelemeny = await velemenyekModel.postOneVelemeny(
            felhasznalo_id,
            szerzo_nev,
            velemeny
        );

        return res.status(201).json({
            uzenet: "Sikeres vélemény beküldés!",
            adatok: ujVelemeny
        });

    } catch (error) {
        console.error("Hiba a vélemény feltöltésekor:", error)   ;
        return res.status(500).json({ uzenet: "Szerverhiba történt."});
    }
};

module.exports = {
    getEgyVelemeny,
    postEgyVelemeny
}