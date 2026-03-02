const Machine = require("../models/Machine");

exports.getAllMachines = async (req, res) => {
    const machines = await Machine.find();
    res.json(machines);
};

exports.createMachine = async (req, res) => {
    const machine = await Machine.create(req.body);
    res.status(201).json(machine);
};

exports.getMachineStatus = async (req, res) => {
    const machine = await Machine.findById(req.params.id);
    if (!machine) return res.status(404).json({ message: "Not found" });

    const today = new Date();
    const nextDate = machine.nextMaintenanceDate;

    if (today > nextDate) {
        machine.status = "Needs Maintenance";
        await machine.save();
    }

    res.json({
        name: machine.name,
        status: machine.status,
        nextMaintenanceDate: nextDate
    });
};

exports.updateMaintenanceDate = async (req, res) => {
    const machine = await Machine.findById(req.params.id);
    machine.lastMaintenanceDate = new Date();
    machine.status = "Operational";
    await machine.save();
    res.json(machine);
};
