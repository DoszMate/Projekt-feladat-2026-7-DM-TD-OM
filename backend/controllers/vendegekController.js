const vendegekModel = require("../models/vendegekModel");

// Ellenörzi hogy vannak-e vendégek
const getEgyVendeg = async (req, res) => {
    try {
        const vendeg = await vendegekModel.getOneVendeg(req.params.id);

        if (!vendeg) {
            return res.status(404).json({ uzenet: "A vendég nem található!" });
        }
        
        return res.status(200).json(vendeg);

    } catch (error) {
        console.error("Hiba a vendég lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
}

// Ellenörzi hogy helyes-e a bejelentkezés
const bejelentkezes = async (req, res) => {
    try {
        const { email, jelszo } = req.body || {};

        if (!email || !jelszo) {
            return res.status(400).json({ uzenet: "Az email és a jelszó megadása kötelező!" });
        }

        const felhasznalo = await vendegekModel.loginVendeg(email, jelszo);

        if (!felhasznalo) {
            return res.status(401).json({ uzenet: "Hibás email cím vagy jelszó!" });
        }

        return res.status(200).json({
            uzenet: "Sikeres bejelentkezés!",
            adatok: felhasznalo // Ezt menti el az Angular AuthService-be (benne a felhasznalo_id-val)
        });
    } catch (error) {
        console.error("Hiba bejelentkezéskor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

// Az új vendég adatainak ellenörzése
const postEgyVendeg = async (req,res) => {
    try {
        const { 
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
        } = req.body || {};

        if (!felhasznalonev || 
            !vezeteknev || 
            !keresztnev || 
            !email || 
            !jelszo || 
            jogkor === undefined || 
            !ir_szam ||
            !telepules ||
            !utca_hazszam) {
            return res.status(400).json({ uzenet: "Minden kötelező mezőt ki kell tölteni!" });
        }

        const ujVendeg = await vendegekModel.postOneVendeg(
            felhasznalonev, 
            vezeteknev, 
            keresztnev, 
            email,
            jelszo,
            jogkor, 
            ir_szam, 
            telepules, 
            utca_hazszam, 
            adoszam || null
        );

        return res.status(201).json({ uzenet: "Sikeres regisztráció!", "feltöltött adatok": ujVendeg });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ uzenet: "Ez az email cím vagy felhasználónév már foglalt!" });
        }

        console.error("Hiba az új vendég létrehozásakor: ", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt a mentés során." });
    }

}

// Meglévő vendég adatainak módosítása
const modifyEgyVendeg = async (req, res) => {
    try {
        const azon = req.params.id;
        const { 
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
        } = req.body;

        if (!felhasznalonev || 
            !vezeteknev || 
            !keresztnev || 
            !email || 
            !jelszo || 
            jogkor === undefined || 
            !ir_szam ||
            !telepules ||
            !utca_hazszam) {
            return res.status(400).json({ uzenet: "Minden kötelező mezőt ki kell tölteni!" });
        }

        const modositottSorok = await vendegekModel.modifyOneVendeg(
            azon,
            felhasznalonev, 
            vezeteknev, 
            keresztnev, 
            email, 
            jelszo, 
            jogkor, 
            ir_szam, 
            telepules, 
            utca_hazszam, 
            adoszam || null
        );

        if (modositottSorok === 0) {
            return res.status(404).json({ uzenet: "A módosítani kívánt vendég nem található!" });
        }

        return res.status(200).json({ uzenet: "A vendég adatai sikeresen módosítva!" });

    } catch (error) {
        console.error("Hiba a vendég adatainak módosításakor: ", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt a módosítás során." });
    }

}

module.exports = {
    getEgyVendeg,
    bejelentkezes,
    postEgyVendeg,
    modifyEgyVendeg
}