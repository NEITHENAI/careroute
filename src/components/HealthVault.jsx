import React from 'react';
import { Folder, FileText, Download, Share2, TrendingUp, Activity, Smartphone, QrCode } from 'lucide-react';

import { useGlobalState } from '../context/GlobalState';
import { useState } from 'react';

const HealthVault = () => {
  const { vitals, addVital } = useGlobalState();
  const [showLogForm, setShowLogForm] = useState(false);
  const [newVital, setNewVital] = useState({ type: 'bp', value: '' });
  const [isSharing, setIsSharing] = useState(false);

  const handleLog = (e) => {
    e.preventDefault();
    if (!newVital.value) return;
    addVital(newVital.type, newVital.value);
    setNewVital({ ...newVital, value: '' });
    setShowLogForm(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '22px', marginBottom: '4px' }}>Health Vault</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Chronic Care Portfolios</p>
        </div>
        <button 
          onClick={() => setShowLogForm(!showLogForm)}
          style={{ 
            backgroundColor: 'var(--navigator-teal)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '50%', 
            width: '32px', 
            height: '32px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}
        >
          {showLogForm ? '-' : '+'}
        </button>
      </header>

      {showLogForm && (
        <form className="card" onSubmit={handleLog} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select 
            value={newVital.type}
            onChange={(e) => setNewVital({ ...newVital, type: e.target.value })}
            style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          >
            <option value="bp">BP</option>
            <option value="glucose">Glucose</option>
            <option value="weight">Weight</option>
          </select>
          <input 
            type="text" 
            placeholder="Value" 
            value={newVital.value}
            onChange={(e) => setNewVital({ ...newVital, value: e.target.value })}
            style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '8px 16px' }}>Log</button>
        </form>
      )}

      {/* Vitals Summary */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '16px' }}>Vitals Tracker</h3>
          <TrendingUp size={18} color="var(--navigator-teal)" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <VitalCard label="BP" value={vitals.bp.value} unit="mmHg" status="Stable" color="#10b981" />
          <VitalCard label="Glucose" value={vitals.glucose.value} unit="mmol/L" status="Normal" color="#3b82f6" />
        </div>
      </section>

      {/* Chart Simulation */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <p style={{ fontSize: '14px', fontWeight: '600' }}>Historical Trend</p>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Last 7 Logs</span>
        </div>
        <div style={{ height: '100px', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
          {vitals.bp.history.map((h, i) => (
            <div key={i} style={{ 
              flex: 1, 
              height: `${(h / 140) * 100}%`, 
              backgroundColor: i === vitals.bp.history.length - 1 ? 'var(--navigator-teal)' : '#e2e8f0', 
              borderRadius: '4px' 
            }}></div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Log #1</span>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Latest</span>
        </div>
      </section>

      {/* Document Center */}
      <section>
        <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Document Center</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <DocItem icon={<Folder size={20} color="#3b82f6" />} title="Lab Results" count="12 Files" />
          <DocItem icon={<FileText size={20} color="#8b5cf6" />} title="Imaging & X-Rays" count="4 Files" />
          <DocItem icon={<Smartphone size={20} color="#10b981" />} title="Discharge Summaries" count="2 Files" />
        </div>
      </section>

      {/* Sharing Controls */}
      <section className="card" style={{ border: '2px dashed var(--navigator-teal)', backgroundColor: 'transparent' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ color: 'var(--navigator-teal)' }}>
            {isSharing ? <Activity size={32} className="pulse" /> : <QrCode size={32} />}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '14px', fontWeight: '600' }}>Share with Doctor</p>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {isSharing ? 'Access link generated!' : 'Grant temporary access to specific files via secure link.'}
            </p>
          </div>
          <button 
            onClick={() => {
              setIsSharing(true);
              setTimeout(() => setIsSharing(false), 5000);
            }}
            style={{ 
              backgroundColor: isSharing ? 'var(--deep-slate)' : 'var(--navigator-teal)', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: '600'
            }}
          >
            {isSharing ? 'Revoke' : 'Share'}
          </button>
        </div>
      </section>
    </div>
  );
};

const VitalCard = ({ label, value, unit, status, color }) => (
  <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
    <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</p>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
      <span style={{ fontSize: '20px', fontWeight: '700' }}>{value}</span>
      <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{unit}</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: color }}></div>
      <span style={{ fontSize: '10px', color: color, fontWeight: '600' }}>{status}</span>
    </div>
  </div>
);

const DocItem = ({ icon, title, count }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
    {icon}
    <div style={{ flex: 1 }}>
      <p style={{ fontSize: '14px', fontWeight: '500' }}>{title}</p>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{count}</p>
    </div>
    <Download size={18} color="#cbd5e1" />
  </div>
);

export default HealthVault;
