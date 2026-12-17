const webFitAdatbazis = require("../database/connectDb");

// Összes csomag típusának és aktuális árának lekérdezése
async function getAllCsomagok () {
    const sqlScriptGet = "SELECT csomag_tipusa, aktualis_ar FROM csomagok_kapcs";
    
    const [results] = await webFitAdatbazis.execute(sqlScriptGet);
    
    return results;
}

module.exports = {
    getAllCsomagok
}