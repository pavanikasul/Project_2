import React from 'react';
import Sidebar from '../Sidebar';
import '../../styles/main.css';

export default function Layout({ children }) {
  const token = localStorage.getItem('token');

  return (
    <div className="app-layout">
      {token && <Sidebar />}
      <main className="content-wrapper" style={{ marginLeft: token ? undefined : 0, padding: token ? undefined : 0 }}>
        {children}
      </main>
    </div>
  );
}
