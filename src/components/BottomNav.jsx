import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, Heart, ShoppingBag, Shield, Folder } from 'lucide-react';

const BottomNav = () => {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      width: '100%',
      maxWidth: '480px',
      height: '70px',
      backgroundColor: 'white',
      borderTop: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingBottom: 'env(safe-area-inset-bottom)',
      zIndex: 1000,
      boxShadow: '0 -4px 10px rgba(0,0,0,0.05)'
    }}>
      <NavIcon to="/" icon={<Home size={24} />} label="Home" />
      <NavIcon to="/care" icon={<Heart size={24} />} label="Care" />
      <NavIcon to="/pharmacy" icon={<ShoppingBag size={24} />} label="Meds" />
      <NavIcon to="/vault" icon={<Folder size={24} />} label="Vault" />
      <NavIcon to="/insurance" icon={<Shield size={24} />} label="Insure" />
    </nav>
  );
};

const NavIcon = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    style={({ isActive }) => ({
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textDecoration: 'none',
      color: isActive ? 'var(--navigator-teal)' : '#94a3b8',
      fontSize: '10px',
      fontWeight: isActive ? '600' : '400',
      transition: 'color 0.2s'
    })}
  >
    {icon}
    <span style={{ marginTop: '4px' }}>{label}</span>
  </NavLink>
);

export default BottomNav;
