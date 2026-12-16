const webFitAdatbazis = require("../database/connectDb");

// Publikus előnézet a webshop kínálatához
async function getAllEdzestervek() {
    const sqlScriptGet = "SELECT edzesterv_tipusa, edzes_terv_leiras FROM edzestervek;";
    
    const [results] = await webFitAdatbazis.query(sqlScriptGet);
    
    return results;
}

// Egy konkrét edzésterv teljes napi bontásának lekérdezése típus alapján
async function getOneEdzesterv (id) {
    const sqlScriptGetOne = "SELECT * FROM edzestervek WHERE edzesterv_tipusa = ?";
    
    const [results] = await webFitAdatbazis.query(sqlScriptGetOne, [id]);
    
    return results[0] || null;
}

module.exports = {
    getAllEdzestervek,
    getOneEdzesterv
}