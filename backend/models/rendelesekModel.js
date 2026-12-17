const webFitAdatbazis = require("../database/connectDb");

// Felhasználó rendeléseinek lekérdezése
async function getOneRendeles(felhasznalo_id) {
    const sqlScriptGet = `
        SELECT 
            r.rendeles_id,
            r.nem,
            r.cel,
            r.csomag_tipusa,
            r.csomag_leirasa,
            r.fizetett_ar,
            r.afa_kulcs,
            r.fizetes_statusz,
            r.szamla_statusz,
            r.szamla_sorszam,
            r.rendeles_ideje,

            edz.edzes_terv_leiras,
            etr.etrend_leiras,

            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.hetfo ELSE NULL END AS edzes_hetfo,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.kedd ELSE NULL END AS edzes_kedd,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.szerda ELSE NULL END AS edzes_szerda,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.csutortok ELSE NULL END AS edzes_csutortok,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.pentek ELSE NULL END AS edzes_pentek,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.szombat ELSE NULL END AS edzes_szombat,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN edz.vasarnap ELSE NULL END AS edzes_vasarnap,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.hetfo ELSE NULL END AS etrend_hetfo,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.kedd ELSE NULL END AS etrend_kedd,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.szerda ELSE NULL END AS etrend_szerda,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.csutortok ELSE NULL END AS etrend_csutortok,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.pentek ELSE NULL END AS etrend_pentek,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.szombat ELSE NULL END AS etrend_szombat,
            CASE WHEN r.fizetes_statusz = 'fizetve' THEN etr.vasarnap ELSE NULL END AS etrend_vasarnap
        FROM rendelesek r

        INNER JOIN csomagok_kapcs c 
        ON r.csomag_tipusa = c.csomag_tipusa

        INNER JOIN edzestervek edz 
        ON c.edzesterv_tipusa = edz.edzesterv_tipusa

        INNER JOIN etrendek etr 
        ON c.etrend_tipusa = etr.etrend_tipusa
        WHERE r.felhasznalo_id = ?
        ORDER BY r.rendeles_id DESC
    `;

    const [results] = await webFitAdatbazis.execute(sqlScriptGet, [felhasznalo_id]);
    return results;
}

// Rendelés rögzítése 'fuggoben' státusszal
async function postOneRendeles(felhasznalo_id, tetelek) {
    const connection = await webFitAdatbazis.getConnection();
    try {
        await connection.beginTransaction();

        const mentettRendelesek = [];

        for (const tetel of tetelek) {
            const { nem, cel, csomag_tipusa, csomag_leirasa } = tetel;

            const [csomagRows] = await connection.execute(
                "SELECT aktualis_ar FROM csomagok_kapcs WHERE csomag_tipusa = ?",
                [csomag_tipusa]
            );

            if (csomagRows.length === 0) {
                throw new Error(`CSOMAG_NOT_FOUND:${csomag_tipusa}`);
            }

            const fizetett_ar = csomagRows[0].aktualis_ar;

            const sqlScriptPost = `
                INSERT INTO rendelesek 
                (nem, cel, csomag_tipusa, csomag_leirasa, fizetett_ar, afa_kulcs, fizetes_statusz, szamla_statusz, felhasznalo_id) 
                VALUES (?, ?, ?, ?, ?, '27%', 'fuggoben', 'dijbekero', ?)
            `;

            const [result] = await connection.execute(sqlScriptPost, [
                nem,
                cel,
                csomag_tipusa,
                csomag_leirasa,
                fizetett_ar,
                felhasznalo_id
            ]);

            mentettRendelesek.push({
                rendeles_id: result.insertId,
                csomag_tipusa,
                csomag_leirasa,
                fizetett_ar
            });
        }

        await connection.commit();
        return mentettRendelesek;

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

// Sikeres fizetés rögzítése
async function confirmRendelesFizetes(rendeles_id, szamla_sorszam) {
    const sqlScriptUpdate = `
        UPDATE rendelesek 
        SET fizetes_statusz = 'fizetve', 
            szamla_statusz = 'kesz', 
            szamla_sorszam = ? 
        WHERE rendeles_id = ?
    `;
    const [result] = await webFitAdatbazis.execute(sqlScriptUpdate, [szamla_sorszam, rendeles_id]);
    return result.affectedRows;
}

module.exports = {
    getOneRendeles,
    postOneRendeles,
    confirmRendelesFizetes
};
