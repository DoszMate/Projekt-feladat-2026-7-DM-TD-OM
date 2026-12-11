const webFitAdatbazis = require("../database/connectDb");

//Az SQL parancsok végrehajtása
async function sqlLekerdezes(query, adatok = []) {

    return new Promise((resolve, reject) => {

        webFitAdatbazis.query(query, adatok, (err, result) => {

            if (err) {
                return reject(err);
            }

            resolve(result);
        });

    });

}

async function webFitSeed() {
  try {
    
    // Adatok törlése a táblákból
    await sqlLekerdezes("DELETE FROM rendelesek");
    await sqlLekerdezes("DELETE FROM velemenyek");
    await sqlLekerdezes("DELETE FROM csomagok_kapcs");
    await sqlLekerdezes("DELETE FROM edzestervek");
    await sqlLekerdezes("DELETE FROM etrendek");
    await sqlLekerdezes("DELETE FROM vendegek");

    //A vendegek táblába a példa adatok megadása
    const vendegek = [
        [
            "Zsolti123",
            "Tamaskó",
            "Zsolt",
            "tamasko.zsolt@gmail.com",
            "zsolti123",
            "magánszemély",
            "6237",
            "Kecel",
            "Tököly utca 37",
            null
        ]
    ];

    //A vendegek tábla feltöltése
    await sqlLekerdezes(
        `INSERT INTO vendegek
        (felhasznalonev, vezeteknev, keresztnev, email, jelszo, jogkor, ir_szam, telepules, utca_hazszam, adoszam) VALUES ?`,
        [vendegek]
    );

    console.log("Mintaadatok feltöltve a vendegek táblába.");


    // A feltöltött példa vendeg azonosítójának megkeresése
    const vendegekEredmeny = await sqlLekerdezes(
        "SELECT felhasznalo_id FROM vendegek WHERE email = ?",
        ["tamasko.zsolt@gmail.com"]
    );

    const felhasznaloId = vendegekEredmeny[0].felhasznalo_id;

    //Az edzestervek táblába a példa adatok megadása
    const edzestervek = [
        [
            "ferfi_hizos_2n_edz",
            "Felső:\nMell\n\nFekvenyomás\n1 bemelegítés\n4x12\n\nVáll\n\nVállból nyomás\n4x12\n\nTricepsz\n\nTolóckodás\n4x10",
            null,
            null,
            "Alsó:\n\nGuggolás\n4x10\n\nCombfeszítő\n4x12\n\nCombhajlító\n4x12",
            null,
            null,
            null
        ]
    ];

    //Az edzestervek tábla feltöltése
    await sqlLekerdezes(
        `INSERT INTO edzestervek (edzesterv_tipusa, hetfo, kedd, szerda, csutortok, pentek, szombat, vasarnap) VALUES ?`,
        [edzestervek]
    );

    console.log("Mintaadatok feltöltve az edzestervek táblába.");

    //Az etrendek táblába a példa adatok megadása
    const etrendek = [
        [
            "ferfi_hizos_2n_etr",
            "Reggeli:\n\nZabkása:\nHozzávalók:\nzab,tej\nElkészítés:\nCsinálj meg a zabkását\n\nEbéd:\n\nPaprikás krumpli:\nHozzávalók:\nLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the it to make dummy text for Letraset's.\nElkészítés:\nIt is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here.\n\nVacsora:\n\nMarha pörkölt:\nHozzávalók:\nLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the it to make dummy text for Letraset's.\nElkészítés:\nIt is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here.\n\nNasi:\nEgy csomag chips",
            null,
            null,
            "Reggeli:\n\nTejbegríz:\nHozzávalók:\ngríz,tej\nElkészítés:\nCsinálj meg a tejbegrízt\n\nEbéd:\n\nPaprikás krumpli:\nHozzávalók:\nLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the it to make dummy text for Letraset's.\nElkészítés:\nIt is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here.\n\nVacsora:\n\nMarha pörkölt:\nHozzávalók:\nLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the it to make dummy text for Letraset's.\nElkészítés:\nIt is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here.\n\nNasi:\nEgy tábla Milka",
            null,
            null,
            null
        ]
    ];

    //A etrendek tábla feltöltése
    await sqlLekerdezes(
        `INSERT INTO etrendek (etrend_tipusa, hetfo, kedd, szerda, csutortok, pentek, szombat, vasarnap) VALUES ?`,
        [etrendek]
    );

    console.log("Mintaadatok feltöltve az etrendek táblába.");

    //Az csomag_kapcs táblába a példa adatok megadása
    const csomagok_kapcs = [
        [
            "ferfi_hizos_2napos",
            "ferfi_hizos_2n_edz",
            "ferfi_hizos_2n_etr",
            20000
        ]
    ];

    //A csomag_kapcs tábla feltöltése
    await sqlLekerdezes(
        `INSERT INTO csomagok_kapcs (csomag_tipusa, edzesterv_tipusa, etrend_tipusa, aktualis_ar) VALUES ?`,
        [csomagok_kapcs]
    );

    console.log("Mintaadatok feltöltve a csomagok_kapcs táblába.");

    //Az rendelesek táblába a példa adatok megadása
    const rendelesek = [
        [
            "férfi",
            "tömegnövelés",
            "ferfi_hizos_2napos",
            "férfi hízásos, tömegnövelős edzésterv és étrend 2 napra",
            20000,
            "27%",
            "fuggoben",
            "nem készült",
            felhasznaloId
        ]
    ];

    //A rendelesek tábla feltöltése
    await sqlLekerdezes(
        `INSERT INTO rendelesek (nem, cel, csomag_tipusa, csomag_leirasa, fizetett_ar, afa_kulcs, fizetes_statusz, szamla_statusz, felhasznalo_id) VALUES ?`,
        [rendelesek]
    );

    console.log("Mintaadatok feltöltve a rendelesek táblába.");

    //A velemenyek táblába a példa adatok megadása
    const velemenyek = [
        [
            felhasznaloId,
            "Zsolti",
            "Kiváló edző sokat fejlődtem így, hogy nála edzek"
        ]
    ];

    //A velemenyek táblába a példa adatok megadása
    await sqlLekerdezes(
        `INSERT INTO velemenyek (felhasznalo_id, szerzo_nev, velemeny) VALUES ?`,
        [velemenyek]
    );

    console.log("Mintaadatok feltöltve a velemenyek táblába.");

    console.log("\nMinden mintaadat sikeresen feltöltve!");

  //Ha hiba történik megjeleníti
  } catch (err) {
      console.log("Seed hiba:", err);
      throw err;
  }
}

module.exports = webFitSeed;
