const mysql = require("mysql2");

const webFitAdatbazis = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "webfit",
    multipleStatements: true,
    dateStrings: true
});

module.exports = webFitAdatbazis;
