const csomag_kapcsModel = require("../models/edzestervekModel");

const getEgyVendeg = async (req, res) => {
    try {
        const vendeg = await vendegekModel.getOneVendeg(req.params.id);

        if (!vendeg) {
            return res.status(404).json({ uzenet: "A vendég nem található!" });
        }
        
        return res.status(200).json(vendeg);

    } catch (error) {
        console.error("Hiba a vendég lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
}


module.exports = {
    getEgyVendeg
}