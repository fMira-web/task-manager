const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const { getTasks, getTask, createTask, updateTask, deleteTask, updateStatus } = require("../controllers/task.controller");

router.use(auth);
router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/status", updateStatus);

module.exports = router;
