import React, { useState } from 'react';
import api from '../services/api';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError('');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analysis-card">
      <h2>Upload Medical Document</h2>
      <form onSubmit={handleSubmit} className="analysis-form" encType="multipart/form-data">
        <input type="file" accept=".pdf,.doc,.docx,.txt,image/*" onChange={handleFileChange} required />
        <button type="submit" disabled={loading} className="primary-btn">
          {loading ? 'Uploading...' : 'Upload & Analyze'}
        </button>
      </form>
      {error && <p className="error-msg">{error}</p>}
      {result && (
        <div className="summary-card">
          <h3>AI Summary</h3>
          <p>{result.analysis?.summary || JSON.stringify(result.analysis)}</p>
        </div>
      )}
    </div>
  );
};

export default Upload;
