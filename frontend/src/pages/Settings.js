import React from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Shield, Database, Bell } from 'lucide-react';

export default function Settings() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}
    >
      <div className="workspace-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <SettingsIcon size={32} style={{ color: 'var(--primary)' }} />
          System Settings
        </h1>
        <p>Manage your MedNLP account and application preferences.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Security Settings */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
            <Shield size={20} /> Security & Privacy
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-border)' }}>
            <div>
              <p style={{ fontWeight: 600, margin: 0 }}>HIPAA Compliance Mode</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>Ensure all data is encrypted and no PII is stored in logs.</p>
            </div>
            <div style={{ width: '40px', height: '24px', background: 'var(--success)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
              <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }}></div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem' }}>
            <div>
              <p style={{ fontWeight: 600, margin: 0 }}>Two-Factor Authentication</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>Add an extra layer of security to your clinical account.</p>
            </div>
            <button className="secondary-btn" style={{ padding: '0.5rem 1rem' }}>Enable</button>
          </div>
        </div>

        {/* NLP Settings */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>
            <Database size={20} /> AI Extraction Engine
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-border)' }}>
            <div>
              <p style={{ fontWeight: 600, margin: 0 }}>Strict Medical Dictionary Match</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>Only flag symptoms that perfectly match SNOMED CT terminology.</p>
            </div>
            <div style={{ width: '40px', height: '24px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
              <div style={{ width: '20px', height: '20px', background: 'var(--text-muted)', borderRadius: '50%', position: 'absolute', left: '2px', top: '2px' }}></div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem' }}>
            <div>
              <p style={{ fontWeight: 600, margin: 0 }}>Confidence Threshold</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>Minimum AI confidence required to show a detected condition.</p>
            </div>
            <select style={{ background: 'rgba(0,0,0,0.2)', color: 'var(--text-main)', border: '1px solid var(--surface-border)', padding: '0.5rem', borderRadius: '8px' }}>
              <option>High (90%+)</option>
              <option selected>Medium (75%+)</option>
              <option>Low (50%+)</option>
            </select>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
