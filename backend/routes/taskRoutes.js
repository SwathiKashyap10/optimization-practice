const express = require("express");
const router = express.Router();
const { getTasks } = require("../controllers/taskController");
const Task = require("../models/Task");

router.get("/", getTasks);

//Temp route to add data
router.get("/seed", async (req, res) => {
  await Task.insertMany([
    { title: "Learn React Optimization", status: "pending" },
    { title: "Build Backend API", status: "completed" },
    { title: "Understand Debouncing", status: "pending" },
    { title: "Practice DSA", status: "pending" }
  ]);

  res.send("Dummy data added");
});

module.exports = router;