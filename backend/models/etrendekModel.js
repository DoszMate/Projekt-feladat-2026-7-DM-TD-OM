const webFitAdatbazis = require("../database/connectDb");

// Publikus előnézet a webshop kínálatához
async function getAllEtrend() {
    const sqlScriptGet = "SELECT etrend_tipusa, etrend_leiras FROM etrendek;";
    
    const [results] = await webFitAdatbazis.execute(sqlScriptGet);
    
    return results;
}

// Egy konkrét étrend teljes napi bontásának lekérdezése típus alapján
async function getOneEtrend (id) {
    const sqlScriptGet = "SELECT * FROM etrendek WHERE etrend_tipusa = ?";
    
    const [results] = await webFitAdatbazis.execute(sqlScriptGet, [id]);
    
    return results[0] || null;
}

module.exports = {
    getAllEtrend,
    getOneEtrend
}