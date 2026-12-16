const webFitAdatbazis = require("../database/connectDb");

// Összes vélemény lekérdezése
async function getAllVelemeny () {
    const sqlScriptGet = "SELECT * FROM velemenyek ORDER BY velemeny_ideje DESC";
    
    const [results] = await webFitAdatbazis.execute(sqlScriptGet);
    
    return results;
}

async function postOneVelemeny (felhasznalo_id, velemeny) {
    const sqlScriptPost = "INSERT INTO velemenyek (felhasznalo_id, szerzo_nev, velemeny) VALUES (?, ?, ?)";

    const [result] = await webFitAdatbazis.execute(sqlScriptPost, [felhasznalo_id, szerzo_nev, velemeny]);

    return result.insertId;
}

module.exports = {
    getAllVelemeny,
    postOneVelemeny
}