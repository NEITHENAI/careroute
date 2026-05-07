import React from 'react';
import { Shield, CreditCard, Search, MapPin, CheckCircle, Smartphone, ArrowRight, Zap } from 'lucide-react';

import { useGlobalState } from '../context/GlobalState';
import { useState, useEffect } from 'react';

const InsurancePortal = () => {
  const { insurance } = useGlobalState();
  const [search, setSearch] = useState('');
  const [authToken, setAuthToken] = useState(null);
  const [expiry, setExpiry] = useState(0);

  const hospitals = [
    { name: "City General Hospital", distance: "1.2 km", status: "Cashless Ready" },
    { name: "North Star Medical Center", distance: "3.5 km", status: "Cashless Ready" },
    { name: "Westside Clinic", distance: "5.0 km", status: "Cashless Ready" }
  ];

  const filteredHospitals = hospitals.filter(h => 
    h.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleGenerate = () => {
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    setAuthToken(token);
    setExpiry(300); // 5 minutes
  };

  useEffect(() => {
    let timer;
    if (expiry > 0) {
      timer = setInterval(() => setExpiry(expiry - 1), 1000);
    } else {
      setAuthToken(null);
    }
    return () => clearInterval(timer);
  }, [expiry]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header>
        <h2 style={{ fontSize: '22px', marginBottom: '4px' }}>Insurance Portal</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>The Financial Safety Net</p>
      </header>

      {/* Digital Insurance Card */}
      <section className="card" style={{ 
        background: 'linear-gradient(135deg, var(--deep-slate) 0%, #1e293b 100%)', 
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1 }}>
          <Shield size={120} />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', letterSpacing: '1px' }}>CareRoute <span style={{ fontWeight: '400', fontSize: '12px' }}>INSURE</span></h3>
            <Shield size={24} color="var(--navigator-teal)" />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '10px', opacity: 0.6, textTransform: 'uppercase' }}>Member Name</p>
            <p style={{ fontSize: '16px', fontWeight: '500' }}>Neithen J. Doe</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '10px', opacity: 0.6, textTransform: 'uppercase' }}>Policy Number</p>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>{insurance.policyNumber}</p>
            </div>
            <div>
              <p style={{ fontSize: '10px', opacity: 0.6, textTransform: 'uppercase' }}>Valid Thru</p>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>{insurance.validThru}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cashless Routing */}
      <section>
        <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Cashless Routing</h3>
        <div className="card">
          <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Find Partner Hospital</p>
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} size={16} color="#94a3b8" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by hospital name..." 
              style={{
                width: '100%',
                padding: '10px 12px 10px 36px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                outline: 'none',
                fontSize: '13px'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredHospitals.map((h, i) => (
              <HospitalItem key={i} name={h.name} distance={h.distance} status={h.status} />
            ))}
          </div>
        </div>
      </section>

      {/* Authorization Token */}
      <section className="card" style={{ border: authToken ? '2px solid var(--navigator-teal)' : '2px solid #dcfce7', backgroundColor: authToken ? '#f0fdfa' : '#f0fdf4' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ color: authToken ? 'var(--navigator-teal)' : '#16a34a' }}>
            {authToken ? <CreditCard size={24} /> : <Zap size={24} />}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '14px', fontWeight: '600', color: authToken ? 'var(--navigator-teal-dark)' : '#166534' }}>
              {authToken ? 'Authorization Token' : 'Quick Admission'}
            </p>
            <p style={{ fontSize: '12px', color: '#166534', opacity: 0.8 }}>
              {authToken ? `Code: ${authToken} (Expires in ${Math.floor(expiry / 60)}:${(expiry % 60).toString().padStart(2, '0')})` : 'Generate a token for cashless admission.'}
            </p>
          </div>
          <button 
            onClick={handleGenerate}
            style={{ 
              backgroundColor: authToken ? 'var(--deep-slate)' : '#16a34a', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            {authToken ? 'Refresh' : 'Generate'}
          </button>
        </div>
      </section>

      {/* Claims History */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '16px' }}>Recent Claims</h3>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>See All</span>
        </div>
        {insurance.claims.map(claim => (
          <div key={claim.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '8px', 
              backgroundColor: '#f1f5f9', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'var(--deep-slate)'
            }}>
              <CheckCircle size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>{claim.title}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{claim.date} • {claim.amount}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '12px', fontWeight: '700', color: '#16a34a' }}>{claim.status}</p>
              <ArrowRight size={14} color="#cbd5e1" />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

const HospitalItem = ({ name, distance, status }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
    <div>
      <p style={{ fontSize: '13px', fontWeight: '600' }}>{name}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <MapPin size={10} color="#94a3b8" />
        <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{distance}</span>
      </div>
    </div>
    <span style={{ fontSize: '10px', fontWeight: '700', color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '10px' }}>
      {status}
    </span>
  </div>
);

// Fix for template literal in HospitalItem
const varTextSecondary = '#64748b'; 

export default InsurancePortal;
