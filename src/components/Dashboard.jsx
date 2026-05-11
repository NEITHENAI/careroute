import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, User, ArrowRight, Zap, Microscope, Pill, Activity, AlertCircle, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.jpg';

import { useGlobalState } from '../context/GlobalState';
import { useState, useEffect } from 'react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, setCareRoute } = useGlobalState();
  const [panicCountdown, setPanicCountdown] = useState(null);

  useEffect(() => {
    let timer;
    if (panicCountdown !== null && panicCountdown > 0) {
      timer = setTimeout(() => setPanicCountdown(panicCountdown - 1), 1000);
    } else if (panicCountdown === 0) {
      alert("Emergency Dispatch Triggered! Location shared with Ambulance.");
      setPanicCountdown(null);
      setCareRoute('Emergency');
    }
    return () => clearTimeout(timer);
  }, [panicCountdown]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            width: '45px', 
            height: '45px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--soft-slate)',
            overflow: 'hidden',
            border: '2px solid var(--navigator-teal)'
          }}>
            <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '18px', color: 'var(--deep-slate)' }}>Hi, {user.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                backgroundColor: user.careStatus === 'All Clear' ? '#22c55e' : 'var(--emergency-red)' 
              }}></div>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Care Status: {user.careStatus}</span>
            </div>
          </div>
        </div>
        <button style={{ 
          background: 'none', 
          border: 'none', 
          color: 'var(--deep-slate)',
          position: 'relative'
        }}>
          <Bell size={24} />
          <span style={{ 
            position: 'absolute', 
            top: '0', 
            right: '0', 
            width: '8px', 
            height: '8px', 
            backgroundColor: 'var(--emergency-red)', 
            borderRadius: '50%',
            border: '2px solid white'
          }}></span>
        </button>
      </header>

      {/* Proactive Alert Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card" 
        style={{ 
          backgroundColor: '#fffbeb', 
          border: '1px solid #fde68a',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          cursor: 'pointer'
        }}
        onClick={() => setCareRoute('Clinician Visit')}
      >
        <div style={{ color: '#d97706' }}><AlertCircle size={24} /></div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#92400e' }}>Health Insight</p>
          <p style={{ fontSize: '12px', color: '#b45309' }}>Your blood pressure reading from this morning is slightly high. Tap to speak to a clinician.</p>
        </div>
        <ArrowRight size={18} color="#d97706" />
      </motion.div>

      {/* Quick Actions */}
      <section>
        <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Quick Actions</h3>
        <div className="horizontal-scroll">
          <QuickActionCard icon={<Zap size={20} />} label="AI Triage" color="#8b5cf6" to="/triage" />
          <QuickActionCard icon={<Microscope size={20} />} label="Book Lab" color="#3b82f6" to="/care" />
          <QuickActionCard icon={<Pill size={20} />} label="Order Meds" color="#10b981" to="/pharmacy" />
          <QuickActionCard icon={<Activity size={20} />} label="Clinician" color="#f59e0b" to="/care" />
          <QuickActionCard icon={<Heart size={20} />} label="Specialized" color="#ec4899" to="/specialized-care" />
        </div>
      </section>

      {/* Specialized Care Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={() => navigate('/specialized-care')}
        className="card"
        style={{
          background: 'linear-gradient(135deg, #0f766e 0%, #2dd4bf 100%)',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}
      >
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Heart size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '14px', fontWeight: '700' }}>Chronic & Elderly Care</p>
          <p style={{ fontSize: '11px', opacity: 0.85 }}>Long-term health programs tailored for you</p>
        </div>
        <ArrowRight size={20} />
      </motion.div>

      {/* Daily Health Summary */}
      <section className="card">
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Daily Health Summary</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Meds Consistency</span>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>{user.medConsistency}%</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${user.medConsistency}%`, height: '100%', backgroundColor: 'var(--navigator-teal)' }}></div>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Next dose: <span style={{ color: 'var(--deep-slate)', fontWeight: '600' }}>{user.nextDose}</span>
          </p>
        </div>
      </section>

      {/* Panic Button */}
      <div style={{ 
        position: 'fixed', 
        bottom: '90px', 
        right: '20px', 
        zIndex: 100
      }}>
        <button 
          className={panicCountdown === null ? "pulse" : ""} 
          onClick={() => panicCountdown === null ? setPanicCountdown(3) : setPanicCountdown(null)}
          style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--emergency-red)', 
            border: 'none',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(239, 68, 68, 0.4)',
            cursor: 'pointer'
          }}
        >
          {panicCountdown === null ? (
            <>
              <AlertCircle size={28} />
              <span style={{ fontSize: '10px', fontWeight: 'bold', marginTop: '2px' }}>PANIC</span>
            </>
          ) : (
            <span style={{ fontSize: '24px', fontWeight: 'bold' }}>{panicCountdown}</span>
          )}
        </button>
      </div>
    </div>
  );
};

const QuickActionCard = ({ icon, label, color, to }) => {
  const navigate = useNavigate();
  return (
    <div onClick={() => navigate(to)} className="card" style={{ 
      minWidth: '100px', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '8px',
      padding: '16px',
      cursor: 'pointer'
    }}>
      <div style={{ 
        width: '40px', 
        height: '40px', 
        borderRadius: '12px', 
        backgroundColor: `${color}15`, 
        color: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </div>
      <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--deep-slate)' }}>{label}</span>
    </div>
  );
};

export default Dashboard;
