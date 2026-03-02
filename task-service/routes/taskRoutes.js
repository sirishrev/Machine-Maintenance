
const express = require("express");
const router = express.Router();
const controller = require("../controllers/taskController");

router.post("/", controller.createTask);
router.get("/upcoming", controller.getUpcomingTasks);
router.put("/:id/complete", controller.completeTask);

module.exports = router;
