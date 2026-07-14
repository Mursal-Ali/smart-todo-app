const Task = require("../models/Task");

// add task
const addTask = async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user.id });

    res.status(201).json({
      message: "Task added successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get single task
const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ user: req.user.id, _id: req.params.id });

    if (!task) {
      return res.status(404).json({ message: "Task is not found!" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// update task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { user: req.user.id, _id: req.params.id },
      req.body,
      { new: true },
    );

    if (!task) {
      return res.status(404).json({ message: "No task to update!" });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// delete task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      user: req.user.id,
      _id: req.params.id,
    });

    if (!task) {
      return res.status(404).json({ message: "No task to delete" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addTask,
  getTask,
  getTasks,
  updateTask,
  deleteTask,
};
