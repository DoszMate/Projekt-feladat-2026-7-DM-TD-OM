const edzestervekModel = require("../models/edzestervekModel");

// Publikus lista a webshop kínálatához
const getMindEdzestervek = async (req, res) => {
    try {
        const edzestervek = await edzestervekModel.getAllEdzestervek();
        
        return res.status(200).json(edzestervek);

    } catch (error) {
        console.error("Hiba a edzéstervek lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

// Egy konkrét edzésterv lekérdezése típus alapján
const getEgyEdzesterv = async (req, res) => {
    try {
        const edzesterv = await edzestervekModel.getOneEdzesterv(req.params.tipus);

        if (!edzesterv) {
            return res.status(404).json({ uzenet: "Az edzésterv nem található!" });
        }
        
        return res.status(200).json(edzesterv);

    } catch (error) {
        console.error("Hiba a edzésterv lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

module.exports = {
    getMindEdzestervek,
    getEgyEdzesterv
}