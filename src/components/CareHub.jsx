import React from 'react';
import { Microscope, Activity, Home, User, MapPin, Clock, ChevronRight } from 'lucide-react';
import { useGlobalState } from '../context/GlobalState';
import { useState, useEffect } from 'react';

const CareHub = () => {
  const { setCareRoute, activeRoute } = useGlobalState();
  const [bookingStep, setBookingStep] = useState('list');
  const [eta, setEta] = useState(12);

  useEffect(() => {
    let timer;
    if (activeRoute === 'Clinician Visit' && eta > 0) {
      timer = setTimeout(() => setEta(eta - 1), 5000); // Faster simulation
    }
    return () => clearTimeout(timer);
  }, [activeRoute, eta]);

  const handleBook = (service) => {
    setBookingStep('confirming');
    setTimeout(() => {
      setCareRoute('Clinician Visit');
      setBookingStep('list');
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header>
        <h2 style={{ fontSize: '22px', marginBottom: '4px' }}>Care Hub</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Hospital-at-Home Logistics</p>
      </header>

      {bookingStep === 'confirming' ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <div className="pulse" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--navigator-teal)', margin: '0 auto 16px' }}></div>
          <p style={{ fontWeight: '600' }}>Confirming your Route...</p>
        </div>
      ) : (
        <>
          <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '16px' }}>Available Services</h3>
            <ServiceCard 
              icon={<Microscope size={24} />} 
              title="Mobile Lab" 
              desc="Professional sample collection at home." 
              price="Starting at $25"
              onClick={() => handleBook('Mobile Lab')}
            />
            <ServiceCard 
              icon={<Activity size={24} />} 
              title="Home Nursing" 
              desc="Qualified nurses for post-op or chronic care." 
              price="Starting at $40/hr"
              onClick={() => handleBook('Home Nursing')}
            />
          </section>

          {activeRoute === 'Clinician Visit' && (
            <section className="card">
              <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Ongoing Route</h3>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ 
                  width: '60px', 
                  height: '60px', 
                  borderRadius: '12px', 
                  backgroundColor: '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100" alt="Doctor" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600' }}>Dr. Sarah Jenkins</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>On the way to your location</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', color: 'var(--navigator-teal)' }}>
                    <Clock size={12} />
                    <span style={{ fontSize: '12px', fontWeight: '600' }}>ETA: {eta} mins</span>
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Route Progress</span>
                  <span style={{ fontSize: '12px', fontWeight: '600' }}>{eta === 0 ? 'Arrived' : 'In Transit'}</span>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', position: 'relative' }}>
                  <div style={{ width: `${100 - (eta * 8.3)}%`, height: '100%', backgroundColor: 'var(--navigator-teal)', borderRadius: '3px' }}></div>
                </div>
              </div>
            </section>
          )}

          <section className="card" style={{ backgroundColor: 'var(--deep-slate)', color: 'white' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '12px', opacity: 0.8 }}>Current Address</p>
                <p style={{ fontSize: '14px', fontWeight: '500' }}>42 Clinical Way, North District</p>
              </div>
              <MapPin size={20} color="var(--navigator-teal)" />
            </div>
          </section>
        </>
      )}
    </div>
  );
};

const ServiceCard = ({ icon, title, desc, price, onClick }) => (
  <div onClick={onClick} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', cursor: 'pointer' }}>
    <div style={{ 
      width: '48px', 
      height: '48px', 
      borderRadius: '12px', 
      backgroundColor: 'var(--soft-slate)', 
      color: 'var(--navigator-teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {icon}
    </div>
    <div style={{ flex: 1 }}>
      <p style={{ fontSize: '15px', fontWeight: '600' }}>{title}</p>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{desc}</p>
      <p style={{ fontSize: '12px', fontWeight: '700', color: 'var(--navigator-teal)', marginTop: '4px' }}>{price}</p>
    </div>
    <ChevronRight size={20} color="#cbd5e1" />
  </div>
);

export default CareHub;
