import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Heart, Users, Plus, Check, CheckCircle, Clock, Phone, ArrowRight } from 'lucide-react';

const CHRONIC_CONDITIONS = [
  { id: 'diabetes', name: 'Diabetes (Type 1 & 2)', icon: '🩸', desc: 'Blood sugar monitoring & insulin management' },
  { id: 'hypertension', name: 'Hypertension', icon: '❤️', desc: 'Blood pressure control & cardiovascular care' },
  { id: 'asthma', name: 'Asthma & COPD', icon: '🫁', desc: 'Respiratory management & inhaler therapy' },
  { id: 'hiv', name: 'HIV/AIDS', icon: '🛡️', desc: 'ARV adherence & viral load monitoring' },
  { id: 'kidney', name: 'Chronic Kidney Disease', icon: '🫘', desc: 'Renal function tracking & dialysis coordination' },
  { id: 'heart', name: 'Heart Failure', icon: '🫀', desc: 'Cardiac monitoring & medication management' },
  { id: 'epilepsy', name: 'Epilepsy', icon: '🧠', desc: 'Seizure tracking & medication compliance' },
  { id: 'arthritis', name: 'Rheumatoid Arthritis', icon: '🦴', desc: 'Joint care & pain management' },
  { id: 'cancer', name: 'Cancer (Ongoing Treatment)', icon: '🎗️', desc: 'Chemo scheduling & symptom tracking' },
  { id: 'sickle', name: 'Sickle Cell Disease', icon: '🔬', desc: 'Crisis prevention & pain management' },
];

const ELDERLY_PLANS = [
  { id: 'basic', name: 'Essential Care', desc: 'Basic wellness monitoring for independent seniors', features: ['Weekly wellness check-ins', 'Medication reminders', '24/7 emergency line'], color: '#3b82f6' },
  { id: 'standard', name: 'Comfort Care', desc: 'Enhanced support with regular home visits', features: ['Bi-weekly home visits', 'Medication management', 'Fall detection alerts', 'Monthly vitals review'], color: 'var(--navigator-teal)', popular: true },
  { id: 'premium', name: 'Premium Care', desc: 'Comprehensive daily care with a dedicated navigator', features: ['Daily check-ins', 'Dedicated care navigator', 'Home physiotherapy', 'Specialist coordination', 'Family dashboard access'], color: '#8b5cf6' },
];

const SpecializedCare = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('select'); // 'select' | 'chronic' | 'elderly' | 'success'
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const toggleCondition = (id) => {
    setSelectedConditions(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleSignUp = () => {
    setView('success');
  };

  // ---- Selection Screen ----
  if (view === 'select') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 style={{ fontSize: '20px', color: 'var(--deep-slate)' }}>Specialized Care</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Long-term health management programs</p>
          </div>
        </header>

        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          Choose a program tailored to your needs. Our care coordinators will design a personalized health journey for you.
        </p>

        <motion.div
          whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(245, 158, 11, 0.15)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setView('chronic')}
          className="card"
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid #fde68a', background: 'linear-gradient(135deg, #fffbeb 0%, #ffffff 100%)', transition: 'all 0.3s ease' }}
        >
          <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'linear-gradient(135deg, #fde68a 0%, #fef3c7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.5)' }}>
            <Heart size={30} color="#d97706" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '17px', fontWeight: '700', color: '#92400e' }}>Chronic Care</p>
            <p style={{ fontSize: '12px', color: '#b45309', marginTop: '2px' }}>Manage ongoing conditions with a dedicated medical team</p>
          </div>
          <ArrowRight size={20} color="#fcd34d" />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(139, 92, 246, 0.15)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setView('elderly')}
          className="card"
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid #ddd6fe', background: 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%)', transition: 'all 0.3s ease' }}
        >
          <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'linear-gradient(135deg, #ddd6fe 0%, #ede9fe 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.5)' }}>
            <Users size={30} color="#6d28d9" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '17px', fontWeight: '700', color: '#4c1d95' }}>Elderly Care</p>
            <p style={{ fontSize: '12px', color: '#7c3aed', marginTop: '2px' }}>Comprehensive wellness plans tailored for seniors</p>
          </div>
          <ArrowRight size={20} color="#c4b5fd" />
        </motion.div>
      </div>
    );
  }

  // ---- Chronic Care Flow ----
  if (view === 'chronic') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => setView('select')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 style={{ fontSize: '20px', color: 'var(--deep-slate)' }}>Chronic Care</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Select your condition(s) below</p>
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {CHRONIC_CONDITIONS.map(condition => {
            const isSelected = selectedConditions.includes(condition.id);
            return (
              <motion.div
                key={condition.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleCondition(condition.id)}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  border: isSelected ? '2px solid var(--navigator-teal)' : '2px solid transparent',
                  backgroundColor: isSelected ? '#f0fdfa' : 'white',
                  transition: 'all 0.2s ease'
                }}
              >
                <span style={{ fontSize: '24px' }}>{condition.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600' }}>{condition.name}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{condition.desc}</p>
                </div>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  border: isSelected ? 'none' : '2px solid #e2e8f0',
                  backgroundColor: isSelected ? 'var(--navigator-teal)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease'
                }}>
                  {isSelected ? <Check size={16} color="white" /> : <Plus size={14} color="#94a3b8" />}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div style={{ position: 'sticky', bottom: '80px', paddingTop: '8px', zIndex: 10 }}>
          <motion.button
            whileHover={selectedConditions.length > 0 ? { scale: 1.02 } : {}}
            whileTap={selectedConditions.length > 0 ? { scale: 0.98 } : {}}
            onClick={handleSignUp}
            disabled={selectedConditions.length === 0}
            className="btn-primary"
            style={{
              width: '100%',
              padding: '16px',
              fontSize: '16px',
              fontWeight: '700',
              opacity: selectedConditions.length === 0 ? 0.6 : 1,
              background: selectedConditions.length === 0 ? '#94a3b8' : 'linear-gradient(135deg, var(--navigator-teal) 0%, #0d9488 100%)',
              border: 'none',
              boxShadow: selectedConditions.length > 0 ? '0 8px 20px rgba(13, 148, 136, 0.3)' : 'none',
              cursor: selectedConditions.length === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Sign Up — {selectedConditions.length} condition{selectedConditions.length !== 1 ? 's' : ''} selected
          </motion.button>
        </div>
      </div>
    );
  }

  // ---- Elderly Care Flow ----
  if (view === 'elderly') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => setView('select')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 style={{ fontSize: '20px', color: 'var(--deep-slate)' }}>Elderly Care</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Choose a wellness plan</p>
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {ELDERLY_PLANS.map(plan => {
            const isSelected = selectedPlan === plan.id;
            return (
              <motion.div
                key={plan.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlan(plan.id)}
                className="card"
                style={{
                  cursor: 'pointer',
                  border: isSelected ? `2px solid ${plan.color}` : '2px solid transparent',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '-28px',
                    backgroundColor: plan.color,
                    color: 'white',
                    padding: '2px 32px',
                    fontSize: '9px',
                    fontWeight: '700',
                    transform: 'rotate(45deg)',
                    textTransform: 'uppercase'
                  }}>
                    Popular
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <p style={{ fontSize: '16px', fontWeight: '700', color: plan.color }}>{plan.name}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{plan.desc}</p>
                  </div>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: isSelected ? 'none' : '2px solid #e2e8f0',
                    backgroundColor: isSelected ? plan.color : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {isSelected && <Check size={14} color="white" />}
                  </div>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {plan.features.map((f, i) => (
                    <li key={i} style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Check size={12} color={plan.color} /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <div style={{ position: 'sticky', bottom: '80px', paddingTop: '8px', zIndex: 10 }}>
          <motion.button
            whileHover={selectedPlan ? { scale: 1.02 } : {}}
            whileTap={selectedPlan ? { scale: 0.98 } : {}}
            onClick={handleSignUp}
            disabled={!selectedPlan}
            className="btn-primary"
            style={{
              width: '100%',
              padding: '16px',
              fontSize: '16px',
              fontWeight: '700',
              opacity: !selectedPlan ? 0.6 : 1,
              background: !selectedPlan ? '#94a3b8' : 'linear-gradient(135deg, var(--navigator-teal) 0%, #0d9488 100%)',
              border: 'none',
              boxShadow: selectedPlan ? '0 8px 20px rgba(13, 148, 136, 0.3)' : 'none',
              cursor: !selectedPlan ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Enroll Now
          </motion.button>
        </div>
      </div>
    );
  }

  // ---- Success Screen ----
  if (view === 'success') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 200px)', textAlign: 'center', gap: '24px', padding: '20px' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: '#dcfce7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <CheckCircle size={40} color="#16a34a" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 style={{ fontSize: '22px', color: 'var(--deep-slate)', marginBottom: '8px' }}>Application Received!</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '300px' }}>
            Our specialized care coordinator will contact you <strong>within today</strong> to finalize your enrollment and schedule your first consultation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="card"
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '16px' }}
        >
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={20} color="#3b82f6" />
          </div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <p style={{ fontSize: '13px', fontWeight: '600' }}>Expected callback</p>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Within the next 2–4 hours</p>
          </div>
          <Phone size={18} color="var(--navigator-teal)" />
        </motion.div>

        <button
          onClick={() => navigate('/')}
          className="btn-primary"
          style={{ width: '100%', padding: '14px', fontSize: '15px', marginTop: '12px' }}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return null;
};

export default SpecializedCare;
