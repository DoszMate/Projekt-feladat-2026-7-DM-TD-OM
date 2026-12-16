require("dotenv").config();
const mysql = require("mysql2");

const webFitAdatbazis = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dateStrings: true
});

// Kapcsolat tesztelése induláskor
(async () => {
  try {
    const connection = await webFitAdatbazis.getConnection();
    console.log("A WebFit adatbázissal való kapcsolódás létrejött.");
    connection.release();
  } catch (err) {
    console.error("Nem sikerült kapcsolódni a WebFit adatbázishoz:", err);
  }
})();

module.exports = webFitAdatbazis;
