
const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/taskDB")
    .then(() => console.log("Task DB Connected"))
    .catch(err => console.log(err));

app.use("/api/tasks", taskRoutes);

app.listen(5000, () => {
    console.log("Task Service running on port 5000");
});
