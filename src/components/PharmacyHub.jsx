import React from 'react';
import { Search, Pill, FileText, Truck, Map, ChevronRight, Package, Activity, Heart } from 'lucide-react';

import { useGlobalState } from '../context/GlobalState';
import { useState } from 'react';

const PharmacyHub = () => {
  const { startDelivery, activeDelivery } = useGlobalState();
  const [search, setSearch] = useState('');
  
  const categories = [
    { icon: <Pill size={20} />, label: "Vitamins", color: "#3b82f6" },
    { icon: <Package size={20} />, label: "First Aid", color: "#ef4444" },
    { icon: <Activity size={20} />, label: "Diabetes", color: "#f59e0b" },
    { icon: <Heart size={20} />, label: "Hypertension", color: "#ec4899" }
  ];

  const filteredCategories = categories.filter(cat => 
    cat.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header>
        <h2 style={{ fontSize: '22px', marginBottom: '4px' }}>Pharmacy Hub</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>24/7 Logistics & Meds</p>
      </header>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} size={18} color="#94a3b8" />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medications or categories..." 
          style={{
            width: '100%',
            padding: '12px 12px 12px 40px',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            outline: 'none',
            fontSize: '14px'
          }}
        />
      </div>

      {/* Marketplace Sections */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '16px' }}>Your Prescriptions</h3>
          <span style={{ fontSize: '12px', color: 'var(--navigator-teal)', fontWeight: '600' }}>View Vault</span>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid var(--navigator-teal)' }}>
          <div style={{ color: 'var(--navigator-teal)' }}><FileText size={24} /></div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '14px', fontWeight: '600' }}>Lipitor (Atorvastatin)</p>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>10mg • 30 Capsules • Refill Ready</p>
          </div>
          <button 
            onClick={() => startDelivery('Lipitor (10mg)')}
            disabled={activeDelivery?.item === 'Lipitor (10mg)'}
            style={{ 
              backgroundColor: activeDelivery?.item === 'Lipitor (10mg)' ? '#cbd5e1' : 'var(--navigator-teal)', 
              color: 'white', 
              border: 'none', 
              padding: '8px 12px', 
              borderRadius: '8px', 
              fontSize: '12px', 
              fontWeight: '600',
              cursor: activeDelivery?.item === 'Lipitor (10mg)' ? 'default' : 'pointer'
            }}
          >
            {activeDelivery?.item === 'Lipitor (10mg)' ? 'In Transit' : 'Fulfill'}
          </button>
        </div>
      </section>

      {/* Delivery Tracking */}
      {activeDelivery && (
        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              backgroundColor: '#dcfce7', 
              color: '#16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Truck size={20} />
            </div>
            <div>
              <p style={{ fontSize: '14px', fontWeight: '600' }}>Active Delivery</p>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Order {activeDelivery.id}</p>
            </div>
          </div>
          
          <div style={{ 
            height: '120px', 
            backgroundColor: '#f1f5f9', 
            borderRadius: '12px', 
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.3, background: 'url(https://upload.wikimedia.org/wikipedia/commons/b/b0/OpenStreetMap_logo.svg) center/contain repeat' }}></div>
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Map size={32} color="var(--navigator-teal)" className="pulse" />
              <span style={{ fontSize: '12px', fontWeight: '600', marginTop: '4px' }}>Rider is 1.2km away</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                backgroundColor: '#e2e8f0',
                overflow: 'hidden'
              }}>
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=32&h=32" alt="Rider" />
              </div>
              <div>
                <p style={{ fontSize: '12px', fontWeight: '600' }}>{activeDelivery.rider.name} (Rider)</p>
                <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{activeDelivery.rider.phone}</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '12px', fontWeight: '700', color: 'var(--navigator-teal)' }}>OTP: {activeDelivery.rider.otp}</p>
              <p style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Show on delivery</p>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section>
        <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Categories</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {filteredCategories.map((cat, idx) => (
            <CategoryItem key={idx} icon={cat.icon} label={cat.label} color={cat.color} />
          ))}
        </div>
      </section>
    </div>
  );
};

const CategoryItem = ({ icon, label, color }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px' }}>
    <div style={{ color: color }}>{icon}</div>
    <span style={{ fontSize: '13px', fontWeight: '500' }}>{label}</span>
  </div>
);

export default PharmacyHub;
