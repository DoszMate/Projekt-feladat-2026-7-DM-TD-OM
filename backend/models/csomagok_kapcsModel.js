const webFitAdatbazis = require("../database/connectDb");

// Egy edzésterv részleteinek lekérdezése
async function getOneEdzesterv (id) {
    const sqlScriptGet = "SELECT * FROM vendegek WHERE felhasznalo_id = ?";
    
    const [results] = await webFitAdatbazis.promise().query(sqlScriptGet, [id]);
    
    return results[0] || null;
}

module.exports = {
    getOneEdzesterv
}