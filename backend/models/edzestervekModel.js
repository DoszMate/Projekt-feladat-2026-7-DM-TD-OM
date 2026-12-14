const webFitAdatbazis = require("../database/connectDb");

// Egy edzésterv részleteinek lekérdezése
async function getOneEdzesterv (id) {
    const sqlScriptGet = "SELECT * FROM edzestervek WHERE edzesterv_tipusa = ?;";
    
    const [results] = await webFitAdatbazis.promise().query(sqlScriptGet, [id]);
    
    return results[0] || null;
}

module.exports = {
    getOneEdzesterv
}