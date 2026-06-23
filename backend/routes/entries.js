const express = require("express");
const Entry = require("../models/Entry");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth); // saare entries routes login ke baad hi accessible honge

// Sabhi entries laana (category se filter kar sakte hain: /api/entries?category=JCB Profit)
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    const entries = await Entry.find(filter).sort({ date: -1, createdAt: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Nayi entry add karna
router.post("/", async (req, res) => {
  try {
    const { category, date, amount, note } = req.body;

    if (!category || !date || amount === undefined) {
      return res.status(400).json({ message: "Category, Both date and amount are required fields." });
    }

    const entry = await Entry.create({
      category,
      date,
      amount,
      note,
      createdBy: req.userId,
    });

    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Entry update karna
router.put("/:id", async (req, res) => {
  try {
    const { date, amount, note } = req.body;
    const entry = await Entry.findByIdAndUpdate(
      req.params.id,
      { date, amount, note },
      { new: true }
    );
    if (!entry) return res.status(404).json({ message: "Entry not found." });
    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Entry delete karna
router.delete("/:id", async (req, res) => {
  try {
    const entry = await Entry.findByIdAndDelete(req.params.id);
    if (!entry) return res.status(404).json({ message: "Entry not found." });
    res.json({ message: "Entry deleted successfully.." });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
