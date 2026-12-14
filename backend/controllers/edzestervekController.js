const edzestervekModel = require("../models/edzestervekModel");

const getEgyEdzesterv = async (req, res) => {
    try {
        const edzesterv = await edzestervekModel.getOneEdzesterv(req.params.id);

        if (!edzesterv) {
            return res.status(404).json({ uzenet: "Az edzésterv nem található!" });
        }
        
        return res.status(200).json(edzesterv);

    } catch (error) {
        console.error("Hiba a edzésterv lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
}


module.exports = {
    getEgyEdzesterv
}