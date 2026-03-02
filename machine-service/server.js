
const express = require("express");
const mongoose = require("mongoose");
const machineRoutes = require("./routes/machineRoutes");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/machineDB")
    .then(() => console.log("Machine DB Connected"))
    .catch(err => console.log(err));

app.use("/api/machines", machineRoutes);

app.listen(4000, () => {
    console.log("Machine Service running on port 4000");
});
