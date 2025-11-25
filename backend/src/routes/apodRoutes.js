// src/routes/apodRoutes.js
const express = require("express");
const router = express.Router();
const {
  getTodayApod,
  getApodByDate,
  getApodRange,
  getRecentApod,
} = require("../controllers/apodControllers");

// GET /api/apod/today
router.get("/today", async (req, res) => {
  try {
    const data = await getTodayApod();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// GET /api/apod?date=YYYY-MM-DD
router.get("/", async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ error: "Missing 'date' query parameter" });
    }
    const data = await getApodByDate(date);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// GET /api/apod/range?start=YYYY-MM-DD&end=YYYY-MM-DD
router.get("/range", async (req, res) => {
  try {
    const { start, end } = req.query;
    if (!start || !end) {
      return res
        .status(400)
        .json({ error: "Missing 'start' or 'end' query parameters" });
    }
    const data = await getApodRange(start, end);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// GET /api/apod/recent?days=10
router.get("/recent", async (req, res) => {
  try {
    const days = parseInt(req.query.days || "10", 10);
    const data = await getRecentApod(days);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

module.exports = router;
