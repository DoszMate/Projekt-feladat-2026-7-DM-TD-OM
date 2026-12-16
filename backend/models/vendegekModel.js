const webFitAdatbazis = require("../database/connectDb");

// Egy vendég adatainak lekérdezése
async function getOneVendeg(id) {
    const sqlScriptGet = "SELECT felhasznalonev, vezeteknev, keresztnev, email, jogkor, ir_szam, telepules, utca_hazszam, adoszam FROM vendegek WHERE felhasznalo_id = ?";
    
    const [results] = await webFitAdatbazis.execute(sqlScriptGet, [id]);
    
    return results[0] || null;
}

// Bejelentkezéshez felhasználó keresése email és jelszó alapján
async function loginVendeg(email, jelszo) {
    const sqlScriptLogin = `SELECT felhasznalo_id, felhasznalonev, email FROM vendegek WHERE email = ? AND jelszo = ?`;

    const [results] = await webFitAdatbazis.execute(sqlScriptLogin, [email, jelszo]);
    return results[0] || null;
}


// Egy új vendég adatainak feltöltése
async function postOneVendeg(felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam,  adoszam) {
    const sqlScriptPost = "INSERT INTO vendegek (felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam, adoszam) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    const [result] = await webFitAdatbazis.execute(sqlScriptPost, [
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

    return {
        felhasznalo_id: result.insertId,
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
    };
}


// Egy vendég adatainak módosítása
async function modifyOneVendeg(felhasznalo_id, felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam, adoszam) {
    const sqlScriptPut = "UPDATE vendegek SET felhasznalonev = ?, vezeteknev = ?, keresztnev = ?, email = ?, jelszo = ?, jogkor = ?, ir_szam = ?, telepules = ?, utca_hazszam = ?, adoszam = ? WHERE felhasznalo_id = ?";

    const [result] = await webFitAdatbazis.execute(sqlScriptPut, [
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
    loginVendeg,
    postOneVendeg,
    modifyOneVendeg
}