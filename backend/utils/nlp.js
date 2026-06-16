/**
 * Mock NLP utilities for MedNLP AI.
 * In a real implementation you would replace this with calls to an LLM or specialized medical NLP library.
 */

// Simple symptom extraction placeholder – uses substring matching
function extractSymptoms(text) {
  if (!text) return [];
  const knownSymptoms = [
    'fever', 'cough', 'headache', 'chest pain', 'fatigue', 'nausea', 'dizziness',
    'vomiting', 'diarrhea', 'shortness of breath', 'wheezing', 'sore throat',
    'body ache', 'back pain', 'joint pain', 'muscle pain', 'abdominal pain',
    'constipation', 'bloating', 'weight loss', 'weight gain', 'loss of appetite',
    'insomnia', 'anxiety', 'depression', 'rash', 'itching', 'swelling',
    'numbness', 'tingling', 'blurred vision', 'palpitations', 'night sweats',
    'chills', 'weakness', 'confusion', 'seizure', 'tremor',
    'frequent urination', 'blood in urine', 'painful urination',
    'runny nose', 'sneezing', 'ear pain', 'difficulty swallowing'
  ];
  const lowerText = text.toLowerCase();
  return knownSymptoms.filter(sym => lowerText.includes(sym));
}

// Mock summary generator
function generateSummary(symptoms, risks) {
  if ((!symptoms || symptoms.length === 0) && (!risks || risks.length === 0)) {
    return 'No clear symptoms or risk factors detected in the provided text.';
  }
  let summary = '';
  if (symptoms.length > 0) {
    summary += `Detected symptoms: ${symptoms.join(', ')}. `;
  }
  if (risks && risks.length > 0) {
    summary += `Risk indicators identified: ${risks.join(', ')}. `;
  }
  summary += 'Please consult a healthcare professional for further evaluation.';
  return summary;
}

function extractRisks(text) {
  if (!text) return [];
  const knownRisks = [
    'blood pressure', 'cholesterol', 'diabetes', 'hypertension', 'obesity',
    'smoking', 'heart disease', 'stroke', 'cancer', 'asthma',
    'thyroid', 'anemia', 'liver disease', 'kidney disease', 'tuberculosis',
    'hiv', 'hepatitis', 'malaria', 'dengue', 'epilepsy',
    'arthritis', 'osteoporosis', 'pneumonia', 'copd', 'depression'
  ];
  const lowerText = text.toLowerCase();
  return knownRisks.filter(risk => lowerText.includes(risk));
}

// Main exported function used by the reports route
async function analyzeText(text = '', filePath = '') {
  // In a real app you would read the file and extract text, here we just use the provided text.
  const symptoms = extractSymptoms(text);
  const riskIndicators = extractRisks(text);
  const summary = generateSummary(symptoms, riskIndicators);
  // Return an object that mimics what an AI model might output
  return {
    symptoms,
    riskIndicators,
    summary,
    // additional placeholder fields
    confidence: 0.95,
    raw: { text, filePath }
  };
}

module.exports = { analyzeText };
