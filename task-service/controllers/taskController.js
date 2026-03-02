
const Task = require("../models/Task");
const axios = require("axios");

exports.createTask = async (req, res) => {
    const task = await Task.create(req.body);
    res.status(201).json(task);
};

exports.getUpcomingTasks = async (req, res) => {
    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);

    const tasks = await Task.find({
        scheduledDate: { $gte: today, $lte: next7Days },
        status: { $ne: "Completed" }
    });

    res.json(tasks);
};

exports.completeTask = async (req, res) => {
    const task = await Task.findById(req.params.id);
    task.status = "Completed";
    task.completedOn = new Date();
    await task.save();

    await axios.put(`http://localhost:4000/api/machines/${task.machineId}/maintenance`);
    res.json(task);
};
