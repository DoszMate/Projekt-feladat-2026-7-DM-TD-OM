// const webFitAdatbazis = require("../database/webfit");

// // Az összes edzesterv lekérdezése
// function getAllEdzestervek() {
//     return new Promise((resolve, reject) => {
//     webFitAdatbazis.query("SELECT * FROM edzestervek", (err, results) => {
//       if (err) 
//       {
//         return reject(err);
//       }
//       resolve(results);
//     });
//   });
// }

// // Az összes etrend lekérdezése
// function getAllEtrendek() {
//     return new Promise((resolve, reject) => {
//     webFitAdatbazis.query("SELECT * FROM etrendek", (err, results) => {
//       if (err) 
//       {
//         return reject(err);
//       }
//       resolve(results);
//     });
//   });
// }

// // Az összes rendeles lekérdezése
// function getAllRendelesek() {
//     return new Promise((resolve, reject) => {
//     webFitAdatbazis.query("SELECT * FROM rendelesek", (err, results) => {
//       if (err) 
//       {
//         return reject(err);
//       }
//       resolve(results);
//     });
//   });
// }

// // Az összes csomag lekérdezése
// function getAllCsomagok_kapcs() {
//     return new Promise((resolve, reject) => {
//     webFitAdatbazis.query("SELECT * FROM csomagok_kapcs", (err, results) => {
//       if (err) 
//       {
//         return reject(err);
//       }
//       resolve(results);
//     });
//   });
// }


// // Az összes velemeny lekérdezése
// function getAllVelemenyek() {
//     return new Promise((resolve, reject) => {
//     webFitAdatbazis.query("SELECT * FROM velemenyek", (err, results) => {
//       if (err) 
//       {
//         return reject(err);
//       }
//       resolve(results);
//     });
//   });
// }


// // function putEmber (id, ember) {
// //     if (emberek.length - 1 >= 0 || id >= 0) {
// //         emberek[id].nev = ember.nev;
// //         emberek[id].kor = ember.kor;
// //         return true;
// //     }

// //     else {
// //         return false;
// //     }
// // }

// // function deleteEmber (id) {
// //     if (emberek.length - 1 >= 0 || id >= 0) {
// //         emberek.splice(id, 1)
// //         return true;
// //     }
// // }

// module.exports = {
//     getAllEdzestervek,
//     getAllEtrendek,
//     getAllRendelesek,
//     getAllCsomagok_kapcs,
//     getAllVelemenyek
// }