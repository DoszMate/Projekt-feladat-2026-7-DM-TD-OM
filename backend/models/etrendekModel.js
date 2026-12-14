const webFitAdatbazis = require("../database/connectDb");

// Egy étrend részleteinek lekérdezése
async function getOneEtrend (id) {
    const sqlScriptGet = "SELECT * FROM etrendek WHERE etrend_tipusa = ?";
    
    const [results] = await webFitAdatbazis.promise().query(sqlScriptGet, [id]);
    
    return results[0] || null;
}

module.exports = {
    getOneEtrend
}