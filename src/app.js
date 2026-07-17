const express = require("express");
const cors = require("cors");

const playerRoutes = require("./routes/player.routes");
const tournamentRoutes = require("./routes/tournament.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/players", playerRoutes);
app.use("/tournaments", tournamentRoutes);

module.exports = app;