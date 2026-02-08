const express = require("express");
const Lead = require("../models/Lead");

const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");

router.post("/", async (req, res) => {
  try {
    const lead = new Lead(req.body);
    const savedLead = await lead.save();
    res.status(201).json(savedLead);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/", verifyToken, async (req, res) => {

  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
// Update lead (status / notes)
// Update status and notes
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
        notes: req.body.notes
      },
      { new: true }
    );

    res.json(updatedLead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Delete lead
router.delete("/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Lead deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
