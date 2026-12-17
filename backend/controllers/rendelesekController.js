const rendelesekModel = require("../models/rendelesekModel");

// Felhasználó összes rendelésének lekérdezése
const getEgyRendeles = async (req, res) => {
    try {
        const felhasznalo_id = req.params.id;

        if (!felhasznalo_id) {
            return res.status(400).json({ uzenet: "A felhasználó azonosító megadása kötelező!" });
        }

        const rendelesek = await rendelesekModel.getOneRendeles(felhasznalo_id);
        return res.status(200).json(rendelesek);

    } catch (error) {
        console.error("Hiba a rendelések lekérdezésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt." });
    }
};

// Új rendelés rögzítése
const postEgyRendeles = async (req, res) => {
    try {
        const { felhasznalo_id, tetelek } = req.body || {};

        if (!felhasznalo_id || !Array.isArray(tetelek) || tetelek.length === 0) {
            return res.status(400).json({ uzenet: "A felhasználó azonosító és legalább egy csomag megadása kötelező!" });
        }

        for (const tetel of tetelek) {
            if (!tetel.nem || !tetel.cel || !tetel.csomag_tipusa || !tetel.csomag_leirasa) {
                return res.status(400).json({ uzenet: "Minden csomagnál kötelező a nem, cél, csomag típusa és leírása!" });
            }
        }

        const ujRendelesek = await rendelesekModel.postOneRendeles(felhasznalo_id, tetelek);

        // Megjegyzés: Ide kerül majd a Számlázz.hu díjbekérő / fizetési link generálása
        // a mentett 'ujRendelesek' adatai alapján!

        return res.status(201).json({
            uzenet: "A rendelés rögzítve, várakozás a fizetésre!",
            adatok: ujRendelesek
        });

    } catch (error) {
        if (error.message && error.message.startsWith("CSOMAG_NOT_FOUND:")) {
            const hibasCsomag = error.message.split(":")[1];
            return res.status(404).json({ uzenet: `A megadott csomag nem létezik: ${hibasCsomag}` });
        }
        console.error("Hiba a rendelés rögzítésekor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt a rendelés mentése során." });
    }
};

// Számlázz.hu fizetés visszaigazoló
const szamlazzWebhook = async (req, res) => {
    try {
        // A Számlázz.hu értesítéséből kinyert rendelés azonosító és számla sorszám
        const { rendeles_id, szamla_sorszam } = req.body || {};

        if (!rendeles_id || !szamla_sorszam) {
            return res.status(400).json({ uzenet: "Hiányzó rendelés azonosító vagy számla sorszám!" });
        }

        const modositottSorok = await rendelesekModel.confirmRendelesFizetes(rendeles_id, szamla_sorszam);

        if (modositottSorok === 0) {
            return res.status(404).json({ uzenet: "A megadott rendelés nem található!" });
        }

        return res.status(200).json({ uzenet: "Fizetés sikeresen jóváhagyva!" });

    } catch (error) {
        console.error("Hiba a Számlázz.hu webhook feldolgozásakor:", error);
        return res.status(500).json({ uzenet: "Szerverhiba történt a fizetés jóváhagyásakor." });
    }
};

module.exports = {
    getEgyRendeles,
    postEgyRendeles,
    szamlazzWebhook
};
