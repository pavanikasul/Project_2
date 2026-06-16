import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, Activity } from 'lucide-react';

export default function Analytics() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}
    >
      <div className="workspace-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BarChart2 size={32} style={{ color: 'var(--primary)' }} />
          Clinical Analytics Dashboard
        </h1>
        <p>Review hospital-wide NLP processing trends and model performance.</p>
      </div>

      <div className="dashboard-grid">
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}>
          <TrendingUp size={32} style={{ color: 'var(--success)' }} />
          <h3>System Utilization</h3>
          <p style={{ color: 'var(--text-muted)' }}>Over 4,500 reports analyzed this month, saving an estimated 1,200 clinician hours.</p>
        </div>

        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}>
          <Activity size={32} style={{ color: 'var(--secondary)' }} />
          <h3>Model Accuracy</h3>
          <p style={{ color: 'var(--text-muted)' }}>The MedNLP extraction engine is currently operating at a 94.2% confidence score for critical symptom detection.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ marginTop: '2rem', textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Detailed Analytics Coming Soon</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Full graphical charts (Chart.js integration) mapping disease frequencies, drug prescriptions, and patient risk distributions are scheduled for the v2.0 release.
        </p>
      </div>
    </motion.section>
  );
}
