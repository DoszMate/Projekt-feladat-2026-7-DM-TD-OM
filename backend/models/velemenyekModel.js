const webFitAdatbazis = require("../database/connectDb");

// Egy vélemény lekérdezése
async function getOneVelemeny (id) {
    const sqlScriptGet = "SELECT * FROM velemenyek WHERE velemeny_id = ?";
    
    const [results] = await webFitAdatbazis.promise().query(sqlScriptGet, [id]);
    
    return results[0] || null;
}

async function postOneVelemeny (felhasznalo_id, szerzo_nev, velemeny) {
    const sqlScriptPost = "INSERT INTO velemenyek (felhasznalo_id, szerzo_nev, velemeny) VALUES (?, ?, ?)";

    const [result] = await webFitAdatbazis.promise().query(sqlScriptPost, [felhasznalo_id, szerzo_nev, velemeny]);

    return result.affectedRows;
}

module.exports = {
    getOneVelemeny,
    postOneVelemeny
}