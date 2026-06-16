const express = require('express');
const auth = require('../middleware/auth');
const Report = require('../models/Report');
const { analyzeText } = require('../utils/nlp');

const router = express.Router();

// @route   GET /api/reports
// @desc    Get all reports for authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/reports
// @desc    Create a new report (text analysis)
router.post('/', auth, async (req, res) => {
  const { text, filePath } = req.body;
  if (!text && !filePath) {
    return res.status(400).json({ message: 'Provide text or filePath' });
  }
  try {
    const analysis = await analyzeText(text || '', filePath || '');
    const report = new Report({
      userId: req.user,
      text,
      filePath,
      result: analysis,
      summary: analysis.summary,
    });
    await report.save();
    res.json(report);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// @route   DELETE /api/reports/:id
// @desc    Delete a report by ID
router.delete('/:id', auth, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    // Make sure user owns the report
    if (report.userId.toString() !== req.user) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: 'Report removed' });
  } catch (err) {
    console.error(err);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;
