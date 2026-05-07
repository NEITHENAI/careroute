import React from 'react';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <main style={{ flex: 1, padding: '20px' }}>
        {children}
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;
