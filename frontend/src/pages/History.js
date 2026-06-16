import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, FileText, Activity, AlertCircle, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import api from '../services/api';

export default function History() {
  const [reports, setReports] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const { data } = await api.get('/reports');
        setReports(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report?')) return;
    try {
      await api.delete(`/reports/${id}`);
      setReports(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete report');
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { 
      year: 'numeric', month: 'short', day: 'numeric' 
    });
  };

  const formatTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('en-US', { 
      hour: '2-digit', minute: '2-digit' 
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}
    >
      {/* Header */}
      <div className="workspace-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Clock size={32} style={{ color: 'var(--primary)' }} />
          Analysis History
        </h1>
        <p>Review your past medical report analyses</p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="typing-indicator" style={{ margin: '0 auto 1rem' }}>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>Loading your reports...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && reports.length === 0 && (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <FileText size={64} style={{ color: 'var(--surface-border)', marginBottom: '1.5rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No Reports Yet</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Go to the Dashboard to upload and analyze your first medical report.
          </p>
        </div>
      )}

      {/* Reports List */}
      {!loading && reports.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Stats Bar */}
          <div className="glass-panel" style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '1rem 1.5rem', marginBottom: '0.5rem'
          }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Total Reports: <strong style={{ color: 'var(--primary)' }}>{reports.length}</strong>
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Latest: {formatDate(reports[0]?.createdAt)}
            </span>
          </div>

          <AnimatePresence>
            {reports.map((report, index) => (
              <motion.div
                key={report._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel"
                style={{ padding: 0, overflow: 'hidden' }}
              >
                {/* Report Header - Clickable */}
                <div
                  onClick={() => toggleExpand(report._id)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '1.25rem 1.5rem', cursor: 'pointer',
                    borderBottom: expandedId === report._id ? '1px solid var(--surface-border)' : 'none',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(139, 92, 246, 0.2))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FileText size={22} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>
                        Report — {formatDate(report.createdAt)}
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {formatTime(report.createdAt)} • {report.result?.symptoms?.length || 0} symptoms detected
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(report._id); }}
                      style={{
                        background: 'none', border: 'none', color: 'var(--text-muted)',
                        cursor: 'pointer', padding: '0.5rem', borderRadius: '8px',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'none'; }}
                      title="Delete report"
                    >
                      <Trash2 size={16} />
                    </button>
                    {expandedId === report._id ? (
                      <ChevronUp size={20} style={{ color: 'var(--text-muted)' }} />
                    ) : (
                      <ChevronDown size={20} style={{ color: 'var(--text-muted)' }} />
                    )}
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedId === report._id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {/* Summary */}
                        <div style={{
                          background: 'rgba(14, 165, 233, 0.05)',
                          border: '1px solid rgba(14, 165, 233, 0.15)',
                          borderRadius: '12px', padding: '1.25rem'
                        }}>
                          <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                            <FileText size={16} /> Clinical Summary
                          </h4>
                          <p style={{ color: 'var(--text-main)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                            {report.result?.summary || 'No summary available.'}
                          </p>
                        </div>

                        {/* Symptoms & Risks Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          {/* Symptoms */}
                          <div style={{
                            background: 'rgba(139, 92, 246, 0.05)',
                            border: '1px solid rgba(139, 92, 246, 0.15)',
                            borderRadius: '12px', padding: '1.25rem'
                          }}>
                            <h4 style={{ color: '#a78bfa', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                              <Activity size={16} /> Symptoms
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                              {report.result?.symptoms?.length > 0 ? (
                                report.result.symptoms.map((s, i) => (
                                  <span key={i} className="tag">{s}</span>
                                ))
                              ) : (
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>None detected</span>
                              )}
                            </div>
                          </div>

                          {/* Risk Indicators */}
                          <div style={{
                            background: 'rgba(239, 68, 68, 0.05)',
                            border: '1px solid rgba(239, 68, 68, 0.15)',
                            borderRadius: '12px', padding: '1.25rem'
                          }}>
                            <h4 style={{ color: '#fca5a5', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                              <AlertCircle size={16} /> Risk Indicators
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                              {report.result?.riskIndicators?.length > 0 ? (
                                report.result.riskIndicators.map((r, i) => (
                                  <span key={i} className="tag" style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                                    {r.charAt(0).toUpperCase() + r.slice(1)}
                                  </span>
                                ))
                              ) : (
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>None detected</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Original Text Preview */}
                        {report.result?.raw?.text && (
                          <div style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid var(--surface-border)',
                            borderRadius: '12px', padding: '1.25rem'
                          }}>
                            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                              Original Input
                            </h4>
                            <p style={{ 
                              color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.5,
                              maxHeight: '80px', overflow: 'hidden', textOverflow: 'ellipsis'
                            }}>
                              {report.result.raw.text.substring(0, 300)}{report.result.raw.text.length > 300 ? '...' : ''}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.section>
  );
}
