const webFitAdatbazis = require("../database/connectDb");

// Egy vendég adatainak lekérdezése
async function getOneVendeg(id) {
    const sqlScriptGet = "SELECT * FROM vendegek WHERE felhasznalo_id = ?";
    
    const [results] = await webFitAdatbazis.promise().query(sqlScriptGet, [id]);
    
    return results[0] || null;
}


// Egy új vendég adatainak feltöltése
async function postOneVendeg(felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam,  adoszam) {
    const sqlScriptPost = "INSERT INTO vendegek (felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam, adoszam) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    const [result] = await webFitAdatbazis.promise().query(sqlScriptPost, [
        felhasznalonev,
        vezeteknev,
        keresztnev,
        email,
        jelszo,
        jogkor,
        ir_szam,
        telepules,
        utca_hazszam,
        adoszam
    ]);

    return result.info;
}


// Egy vendég adatainak módosítása
async function modifyOneVendeg(felhasznalo_id, felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam, adoszam) {
    const sqlScriptPut = "UPDATE vendegek SET felhasznalonev = ?, vezeteknev = ?, keresztnev = ?, email = ?, jelszo = ?, jogkor = ?, ir_szam = ?, telepules = ?, utca_hazszam = ?, adoszam = ? WHERE felhasznalo_id = ?";

    const [result] = await webFitAdatbazis.promise().query(sqlScriptPut, [
        felhasznalonev,
        vezeteknev,
        keresztnev,
        email,
        jelszo,
        jogkor,
        ir_szam, 
        telepules, 
        utca_hazszam,
        adoszam,
        felhasznalo_id
    ]);

    return result.affectedRows;
}

module.exports = {
    getOneVendeg,
    postOneVendeg,
    modifyOneVendeg
}