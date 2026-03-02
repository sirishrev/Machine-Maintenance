
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    machineId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    taskDescription: String,
    scheduledDate: Date,
    status: {
        type: String,
        enum: ["Scheduled", "Pending", "Completed", "In Progress"],
        default: "Scheduled"
    },
    completedOn: Date
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
