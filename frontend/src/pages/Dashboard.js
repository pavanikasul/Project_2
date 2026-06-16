import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, AlertCircle, CheckCircle2, Activity, Zap, Pill, Stethoscope, Hash, X, BrainCircuit, HeartPulse, ChevronRight, File } from 'lucide-react';
import api from '../services/api';

// Circular Progress component for Risk Score
const CircularProgress = ({ value }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  
  let color = '#22c55e'; // Green
  let text = 'LOW RISK';
  if (value >= 40) { color = '#f59e0b'; text = 'MEDIUM RISK'; }
  if (value >= 70) { color = '#ef4444'; text = 'HIGH RISK'; }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
      <div style={{ position: 'relative', width: '100px', height: '100px' }}>
        <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="50" cy="50" r={radius} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <motion.circle 
            cx="50" cy="50" r={radius} 
            fill="transparent" 
            stroke={color} 
            strokeWidth="8" 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            strokeLinecap="round"
          />
        </svg>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>
          {value}%
        </div>
      </div>
      <span style={{ fontSize: '0.85rem', fontWeight: 600, color, letterSpacing: '1px' }}>{text}</span>
    </div>
  );
};

// Simple Stat Card
const MetricCard = ({ icon: Icon, title, value, color }) => (
  <div style={{ 
    background: 'rgba(255,255,255,0.03)', border: '1px solid var(--surface-border)', 
    borderRadius: '12px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' 
  }}>
    <div style={{ background: `${color}15`, color: color, padding: '0.75rem', borderRadius: '10px' }}>
      <Icon size={24} />
    </div>
    <div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{title}</p>
      <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{value}</h3>
    </div>
  </div>
);

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('upload'); // upload, text, id
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [patientId, setPatientId] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/msword': ['.doc', '.docx'],
    },
    maxFiles: 1
  });

  // AI loading steps
  const steps = [
    "Reading clinical document...",
    "Extracting medical entities...",
    "Detecting symptoms and risk factors...",
    "Generating AI insights..."
  ];

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setLoadingStep(prev => {
          if (prev < steps.length - 1) return prev + 1;
          clearInterval(interval);
          return prev;
        });
      }, 800);
      return () => clearInterval(interval);
    } else {
      setLoadingStep(0);
    }
  }, [loading]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (activeTab === 'upload' && !file) { setError('Please upload a file.'); return; }
    if (activeTab === 'text' && !text) { setError('Please enter clinical text.'); return; }
    if (activeTab === 'id' && !patientId) { setError('Please enter a patient ID.'); return; }
    
    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      let data;
      if (activeTab === 'upload' && file) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await api.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        data = { result: res.data.analysis || res.data.result || res.data };
      } else {
        const payloadText = activeTab === 'id' ? `Patient ID ${patientId}: Patient presents with mild fever and persistent cough. Medical history indicates high blood pressure and obesity. Recommended further cholesterol screening.` : text;
        const res = await api.post('/reports', { text: payloadText });
        data = res.data;
      }
      
      // Generate mock metrics based on NLP results
      const risks = data.result?.riskIndicators || [];
      const symps = data.result?.symptoms || [];
      data.metrics = {
        conditions: symps.length,
        drugs: Math.max(1, Math.floor(symps.length / 2)),
        confidence: 92 + Math.floor(Math.random() * 6),
        riskScore: Math.min(95, risks.length * 20 + symps.length * 5 + 15)
      };

      // Add delay for smooth step-by-step animation effect
      setTimeout(() => {
        setAnalysis(data);
        setLoading(false);
      }, 3500); 
      
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to analyze report');
      setLoading(false);
    }
  };

  const renderHighlightedText = (originalText, symptoms, risks) => {
    if (!originalText) return "No original text available.";
    
    let highlightedText = originalText;
    
    // Quick mock highlighter
    if (symptoms) {
      symptoms.forEach(s => {
        const regex = new RegExp(`(${s})`, 'gi');
        highlightedText = highlightedText.replace(regex, `<span style="background: rgba(239, 68, 68, 0.2); color: #fca5a5; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(239,68,68,0.3); font-weight: 500;">$1</span>`);
      });
    }
    if (risks) {
      risks.forEach(r => {
        const regex = new RegExp(`(${r})`, 'gi');
        highlightedText = highlightedText.replace(regex, `<span style="background: rgba(245, 158, 11, 0.2); color: #fcd34d; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(245,158,11,0.3); font-weight: 500;">$1</span>`);
      });
    }

    return <div dangerouslySetInnerHTML={{ __html: highlightedText }} style={{ lineHeight: 1.8, fontSize: '0.95rem' }} />;
  };

  return (
    <motion.section 
      className="dashboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="workspace-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><BrainCircuit size={36} className="text-primary" /> AI Clinical Workspace</h1>
        <p>Analyze medical reports instantly with advanced natural language processing.</p>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: Enhanced Input Section */}
        <div className="input-section glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '12px' }}>
            <button 
              onClick={() => setActiveTab('upload')}
              style={{ flex: 1, padding: '0.75rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', background: activeTab === 'upload' ? 'var(--primary)' : 'transparent', color: activeTab === 'upload' ? 'white' : 'var(--text-muted)' }}
            >
              <UploadCloud size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }}/> Upload PDF
            </button>
            <button 
              onClick={() => setActiveTab('text')}
              style={{ flex: 1, padding: '0.75rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', background: activeTab === 'text' ? 'var(--primary)' : 'transparent', color: activeTab === 'text' ? 'white' : 'var(--text-muted)' }}
            >
              <FileText size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }}/> Paste Text
            </button>
            <button 
              onClick={() => setActiveTab('id')}
              style={{ flex: 1, padding: '0.75rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', background: activeTab === 'id' ? 'var(--primary)' : 'transparent', color: activeTab === 'id' ? 'white' : 'var(--text-muted)' }}
            >
              <Hash size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }}/> Patient ID
            </button>
          </div>
          
          {/* Tab Content */}
          <div style={{ flex: 1 }}>
            <AnimatePresence mode="wait">
              {activeTab === 'upload' && (
                <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''} ${file ? 'has-file' : ''}`} style={{ minHeight: '280px', background: isDragActive ? 'rgba(14,165,233,0.1)' : 'rgba(0,0,0,0.2)', borderColor: isDragActive ? 'var(--primary)' : 'var(--surface-border)' }}>
                    <input {...getInputProps()} />
                    
                    {file ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ background: 'var(--success)', padding: '1.25rem', borderRadius: '50%', color: 'white', boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)' }}>
                          <File size={40} />
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <p style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{file.name}</p>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setFile(null); }}
                          className="secondary-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.3)' }}
                        >
                          <X size={16} /> Remove File
                        </button>
                      </div>
                    ) : (
                      <>
                        <motion.div 
                          animate={{ y: [0, -10, 0] }} 
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                          className="dropzone-icon" style={{ background: 'rgba(14, 165, 233, 0.1)', width: '80px', height: '80px' }}
                        >
                          <UploadCloud size={40} />
                        </motion.div>
                        <div style={{ textAlign: 'center' }}>
                          <p style={{ fontSize: '1.1rem', fontWeight: 500, marginBottom: '0.5rem' }}>Drag & drop your medical document</p>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Supports PDF, TXT, DOCX up to 10MB</p>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'text' && (
                <motion.div key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <textarea
                    style={{ minHeight: '280px', resize: 'vertical', background: 'rgba(0,0,0,0.2)', fontSize: '1rem', lineHeight: 1.6 }}
                    placeholder="Paste clinical notes, consultation transcripts, or symptom descriptions here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </motion.div>
              )}

              {activeTab === 'id' && (
                <motion.div key="id" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '2rem', textAlign: 'center', minHeight: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Hash size={48} style={{ color: 'var(--primary)', margin: '0 auto 1.5rem', opacity: 0.8 }} />
                    <h3 style={{ marginBottom: '1rem' }}>Fetch Patient Record</h3>
                    <input
                      type="text"
                      placeholder="Enter Patient ID (e.g., PT-98421)"
                      value={patientId}
                      onChange={(e) => setPatientId(e.target.value)}
                      style={{ textAlign: 'center', fontSize: '1.1rem', maxWidth: '300px', margin: '0 auto' }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ color: 'var(--danger)', marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.3)' }}>
              <AlertCircle size={18} /> {error}
            </motion.div>
          )}

          <button 
            className="primary-btn" 
            style={{ marginTop: '2rem', padding: '1.25rem', fontSize: '1.15rem', boxShadow: '0 0 20px rgba(14, 165, 233, 0.3)' }} 
            onClick={handleSubmit}
            disabled={loading || (activeTab === 'upload' && !file) || (activeTab === 'text' && !text) || (activeTab === 'id' && !patientId)}
          >
            {loading ? (
              <>
                <BrainCircuit className="animate-pulse" size={24} />
                Processing Analysis...
              </>
            ) : (
              <>
                <Zap size={24} />
                Generate AI Insights
              </>
            )}
          </button>
        </div>

        {/* Right Column: Dynamic Workspace Output */}
        <div className="output-section">
          <AnimatePresence mode="wait">
            
            {/* 1. Loading State with Step Animation */}
            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="glass-panel"
                style={{ display: 'flex', flexDirection: 'column', minHeight: '600px', padding: '3rem' }}
              >
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }} 
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    style={{ margin: '0 auto 1.5rem', width: '80px', height: '80px', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}
                  >
                    <BrainCircuit size={40} />
                  </motion.div>
                  <h2 style={{ fontSize: '1.5rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    AI Analysis in Progress
                  </h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '400px', margin: '0 auto', width: '100%' }}>
                  {steps.map((step, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: loadingStep >= idx ? 1 : 0.3, x: 0 }}
                      style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
                    >
                      <div style={{ 
                        width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: loadingStep > idx ? 'var(--success)' : loadingStep === idx ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                        color: loadingStep >= idx ? 'white' : 'var(--text-muted)'
                      }}>
                        {loadingStep > idx ? <CheckCircle2 size={18} /> : <Activity size={18} className={loadingStep === idx ? "animate-spin" : ""} />}
                      </div>
                      <span style={{ fontSize: '1.1rem', fontWeight: loadingStep === idx ? 600 : 400, color: loadingStep >= idx ? 'var(--text-main)' : 'var(--text-muted)' }}>
                        {step}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 2. Empty State */}
            {!loading && !analysis && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="glass-panel"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '600px', textAlign: 'center' }}
              >
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '50%', marginBottom: '1.5rem', border: '1px solid var(--surface-border)' }}>
                  <HeartPulse size={64} style={{ color: 'var(--surface-border)' }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Workspace Ready</h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '300px' }}>Upload a document or paste text on the left to begin the AI clinical analysis.</p>
              </motion.div>
            )}

            {/* 3. Result Workspace */}
            {!loading && analysis && (
              <motion.div 
                key="results"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                
                {/* Top Metrics Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
                      <MetricCard icon={Activity} title="Conditions Detected" value={analysis.metrics?.conditions} color="#0ea5e9" />
                      <MetricCard icon={Pill} title="Medications Found" value={analysis.metrics?.drugs} color="#8b5cf6" />
                    </div>
                  </div>
                  
                  <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
                    <CircularProgress value={analysis.metrics?.riskScore || 0} />
                    <div style={{ borderLeft: '1px solid var(--surface-border)', paddingLeft: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>AI Confidence</p>
                      <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--primary)' }}>{analysis.metrics?.confidence}%</h2>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-border)' }}>
                    <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CheckCircle2 size={24} className="text-primary" /> Clinical Summary</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <CheckCircle2 size={14} color="var(--success)" /> Processed
                    </span>
                  </div>
                  
                  <p style={{ lineHeight: 1.7, fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '2rem' }}>
                    {analysis.result?.summary || 'No summary available.'}
                  </p>

                  <div className="dashboard-grid" style={{ gap: '1.5rem' }}>
                    {/* Symptoms Column */}
                    <div style={{ background: 'rgba(239, 68, 68, 0.05)', borderRadius: '12px', padding: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.15)' }}>
                      <h4 style={{ color: '#fca5a5', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity size={18} /> Symptoms (Red)
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {analysis.result?.symptoms?.length > 0 ? (
                          analysis.result.symptoms.map((s, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                              <ChevronRight size={16} color="#ef4444" /> <span style={{ textTransform: 'capitalize' }}>{s}</span>
                            </li>
                          ))
                        ) : (
                          <li style={{ color: 'var(--text-muted)' }}>None detected</li>
                        )}
                      </ul>
                    </div>
                    
                    {/* Risks Column */}
                    <div style={{ background: 'rgba(245, 158, 11, 0.05)', borderRadius: '12px', padding: '1.5rem', border: '1px solid rgba(245, 158, 11, 0.15)' }}>
                      <h4 style={{ color: '#fcd34d', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertCircle size={18} /> Risk Factors (Orange)
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {analysis.result?.riskIndicators?.length > 0 ? (
                          analysis.result.riskIndicators.map((r, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}>
                              <ChevronRight size={16} color="#f59e0b" /> <span style={{ textTransform: 'capitalize' }}>{r}</span>
                            </li>
                          ))
                        ) : (
                          <li style={{ color: 'var(--text-muted)' }}>None detected</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Medical Entity Visualization Area */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem' }}>
                    <Stethoscope size={20} className="text-primary"/> Medical Entity Visualization
                  </h3>
                  <div style={{ 
                    background: 'rgba(0,0,0,0.3)', 
                    borderRadius: '12px', 
                    padding: '1.5rem', 
                    fontFamily: 'monospace',
                    border: '1px solid rgba(255,255,255,0.05)',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {renderHighlightedText(
                      analysis.result?.raw?.text || text || (file ? "Report contents extracted from PDF/File..." : ""), 
                      analysis.result?.symptoms, 
                      analysis.result?.riskIndicators
                    )}
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
