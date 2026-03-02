
const express = require("express");
const router = express.Router();
const controller = require("../controllers/machineController");

router.get("/", controller.getAllMachines);
router.post("/", controller.createMachine);
router.get("/:id/status", controller.getMachineStatus);
router.put("/:id/maintenance", controller.updateMaintenanceDate);

module.exports = router;
