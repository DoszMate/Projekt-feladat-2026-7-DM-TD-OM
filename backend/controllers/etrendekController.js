const etrendekModel = require("../models/etrendekModel");

// Publikus lista a webshop kínálatához
const getMindEtrend = async (req, res) => {
    try {
        const etrendek = await etrendekModel.getAllEtrend();

        return res.status(200).json(etrendek);

    } catch (error) {
        console.error("Hiba a étrendek lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

// Egy konkrét étrend lekérdezése típus alapján
const getEgyEtrend = async (req, res) => {
    try {
        const etrend = await etrendekModel.getOneEtrend(req.params.tipus);

        if (!etrend) {
            return res.status(404).json({ uzenet: "Az étrend nem található!" });
        }
        
        return res.status(200).json(etrend);

    } catch (error) {
        console.error("Hiba az étrend lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

module.exports = {
    getMindEtrend,
    getEgyEtrend
}