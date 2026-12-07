const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/estado", (req, res) => {
  res.json({
    sistema: "Control de Inventario - Proyecto UE Daulis",
    estado: "Funcionando correctamente"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Sistema disponible en el puerto ${PORT}`);
});
