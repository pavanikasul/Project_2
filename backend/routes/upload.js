const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');
const { analyzeText } = require('../utils/nlp');
const Report = require('../models/Report');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// @route   POST /api/upload
// @desc    Upload a file and analyze its content
router.post('/', auth, upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  try {
    let textToAnalyze = '';
    if (req.file.originalname.toLowerCase().endsWith('.txt')) {
      textToAnalyze = fs.readFileSync(req.file.path, 'utf8');
    } else {
      // For the mock demo, simulate OCR/PDF text extraction
      textToAnalyze = "Patient presents with severe headache, fatigue, and a persistent cough. Medical history indicates elevated blood pressure, obesity, and slightly high cholesterol. Suggest monitoring for diabetes.";
    }
    
    const analysis = await analyzeText(textToAnalyze, req.file.path);
    
    // Save to database so it appears in history
    const report = new Report({
      userId: req.user,
      text: textToAnalyze,
      filePath: req.file.path,
      result: analysis,
      summary: analysis.summary,
    });
    await report.save();

    res.json({ filePath: req.file.path, analysis, report });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
