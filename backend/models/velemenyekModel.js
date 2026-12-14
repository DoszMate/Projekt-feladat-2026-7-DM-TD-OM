const webFitAdatbazis = require("../database/connectDb");

// Egy vélemény lekérdezése
async function getOneVelemeny (id) {
    const sqlScriptGet = "SELECT * FROM velemenyek WHERE velemeny_id = ?";
    
    const [results] = await webFitAdatbazis.promise().query(sqlScriptGet, [id]);
    
    return results[0] || null;
}

module.exports = {
    getOneVelemeny
}