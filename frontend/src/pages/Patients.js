import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Filter, User, Trash2 } from 'lucide-react';
import axios from 'axios';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get('http://localhost:5005/api/auth/users');
        setPatients(res.data);
      } catch (err) {
        console.error('Failed to fetch patients', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient record?')) {
      try {
        await axios.delete(`http://localhost:5005/api/auth/users/${id}`);
        setPatients(patients.filter(p => p._id !== id));
      } catch (err) {
        console.error('Failed to delete patient', err);
        alert('Error deleting patient');
      }
    }
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}
    >
      <div className="workspace-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Users size={32} style={{ color: 'var(--primary)' }} />
          Patient Records
        </h1>
        <p>Access and manage integrated electronic health records.</p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={24} /> Registered Patients
          </h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search patients..." 
                className="form-input" 
                style={{ paddingLeft: '3rem', width: '250px' }} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="secondary-btn">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>Loading patient data...</div>
        ) : filteredPatients.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>No patients found.</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Patient ID</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Name</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Email Address</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Registration Date</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient, index) => {
                  // Keep sequential IDs consistent with the original unshuffled array
                  const originalIndex = patients.findIndex(p => p._id === patient._id);
                  return (
                    <tr key={patient._id} style={{ borderBottom: '1px solid var(--surface-border)', transition: 'background 0.2s' }} className="table-row-hover">
                      <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 500 }}>APX-{1000 + patients.length - 1 - originalIndex}</td>
                      <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 500 }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                          <User size={16} />
                        </div>
                        {patient.name}
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{patient.email}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(patient.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '1rem' }}>
                        <button 
                          onClick={() => handleDelete(patient._id)}
                          style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.5rem', borderRadius: '8px', display: 'inline-flex' }}
                          title="Delete Patient"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.section>
  );
}
