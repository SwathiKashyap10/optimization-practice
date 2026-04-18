const Task = require("../models/Task");

// Simple in-memory cache
let cache = {};

exports.getTasks = async (req, res) => {
  const { page = 1, limit = 10, search = "" } = req.query;

  const cacheKey = `${page}-${limit}-${search}`;

  if (cache[cacheKey]) {
    return res.json({
      source: "cache",
      data: cache[cacheKey]
    });
  }

  try {
    const tasks = await Task.find({
      title: { $regex: search, $options: "i" }
    })
      .skip((page - 1) * limit) // pagination
      .limit(parseInt(limit));

    // store in cache
    cache[cacheKey] = tasks;

    res.json({
      source: "db",
      data: tasks
    });

  } catch (err) {
    res.status(500).json(err);
  }
};