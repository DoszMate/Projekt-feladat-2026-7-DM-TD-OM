require("dotenv").config();
const express = require("express");
const cors = require("cors");
const webFitRoute = require("./routes/webFitRoutes");
const webFitSeed = require("./seed/webFitSeed");

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors({ origin: "http://localhost:4200" }));
app.use("/", webFitRoute);


//Az alap adatok betöltése
const RUN_SEED = false;

if (RUN_SEED) {
  webFitSeed()
    .then(() => console.log("Seed futtatva"))
    .catch(err => console.error("Seed hiba:", err));
}

else {
  console.log("Seed nem lett futtatva");
}

app.listen(PORT, ()=>{
    console.log("A szerver fut a http://localhost:" + PORT);
})