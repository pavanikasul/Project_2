const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String },
  filePath: { type: String },
  result: { type: mongoose.Schema.Types.Mixed }, // raw NLP output
  summary: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Report', ReportSchema);
