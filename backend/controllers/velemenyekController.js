const velemenyekModel = require("../models/velemenyekModel");

const getEgyVelemeny = async (req, res) => {
    try {
        const velemeny = await velemenyekModel.getOneVelemeny(req.params.id);

        if (!velemeny) {
            return res.status(404).json({ uzenet: "A vendég nem található!" });
        }
        
        return res.status(200).json(velemeny);

    } catch (error) {
        console.error("Hiba a vélemény lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
}


module.exports = {
    getEgyVelemeny
}