const etrendekModel = require("../models/etrendekModel");

const getEgyEtrend = async (req, res) => {
    try {
        const etrend = await etrendekModel.getOneEtrend(req.params.id);

        if (!etrend) {
            return res.status(404).json({ uzenet: "Az étrend nem található!" });
        }
        
        return res.status(200).json(etrend);

    } catch (error) {
        console.error("Hiba az étrend lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
}

module.exports = {
    getEgyEtrend
}