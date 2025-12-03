const express = require("express");
const app = express();
const port = 3000;


const animales = ["perro", "gato", "jirafa", "leon"];


app.get("/animales", (req, res) => {
  res.json(animales);
});


app.listen(port, () => {
  console.log("Servidor escuchando en http://localhost:" + port);
});
