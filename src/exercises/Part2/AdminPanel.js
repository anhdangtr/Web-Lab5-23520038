// src/exercises/Part2/AdminPanel.js
import React from 'react';

const AdminPanel = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
      <h2>Admin Dashboard</h2>
      <p>This is a heavy component loaded lazily using React.lazy and Suspense.</p>
      <div style={{ height: '200px', background: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        [Chart Visualization Placeholder]
      </div>
    </div>
  );
};

export default AdminPanel;