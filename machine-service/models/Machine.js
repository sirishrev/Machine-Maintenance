const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    lastMaintenanceDate: { type: Date, required: true },
    maintenanceIntervalDays: { type: Number, required: true },
    status: {
        type: String,
        enum: ["Operational", "Needs Maintenance", "Under Maintenance"],
        default: "Operational"
    }
}, { timestamps: true });

machineSchema.virtual("nextMaintenanceDate").get(function () {
    return new Date(
        this.lastMaintenanceDate.getTime() +
        this.maintenanceIntervalDays * 24 * 60 * 60 * 1000
    );
});

module.exports = mongoose.model("Machine", machineSchema);
