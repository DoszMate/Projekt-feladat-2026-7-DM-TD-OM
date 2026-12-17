const webFitAdatbazis = require("../database/connectDb");

// Összes vélemény lekérdezése
async function getAllVelemeny () {
    const sqlScriptGet = "SELECT szerzo_nev, velemeny FROM velemenyek ORDER BY velemeny_ideje DESC";
    
    const [results] = await webFitAdatbazis.execute(sqlScriptGet);
    
    return results;
}

// Új vélemény felvitele
async function postOneVelemeny (felhasznalo_id, velemeny) {
    const [users] = await webFitAdatbazis.execute(
        "SELECT felhasznalonev FROM vendegek WHERE felhasznalo_id = ?", 
        [felhasznalo_id] 
    );

    if (users.length === 0) {
        throw new Error("A felhasznalo nem található");
    }

    const szerzo_nev = users[0].felhasznalonev;

    const sqlScriptPost = "INSERT INTO velemenyek (felhasznalo_id, szerzo_nev, velemeny) VALUES (?, ?, ?)";

    const [result] = await webFitAdatbazis.execute(sqlScriptPost, [felhasznalo_id, szerzo_nev, velemeny]);

    return {
        velemeny_id: result.insertId,
        felhasznalo_id,
        szerzo_nev,
        velemeny
    };
}

module.exports = {
    getAllVelemeny,
    postOneVelemeny
}