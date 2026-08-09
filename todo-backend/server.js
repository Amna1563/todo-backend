const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB verbunden!");
})
.catch((error) => {
console.log("MongoDB Fehler:", error);
});

app.get("/", (req, res) => {
res.send("Todo Backend läuft!");
});

const PORT = 3000;

app.listen(PORT, () => {
console.log(`Server läuft auf http://localhost:${PORT}`);
});