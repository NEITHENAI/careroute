import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AITriage from './components/AITriage';
import CareHub from './components/CareHub';
import PharmacyHub from './components/PharmacyHub';
import HealthVault from './components/HealthVault';
import InsurancePortal from './components/InsurancePortal';
import SpecializedCare from './components/SpecializedCare';

import { GlobalStateProvider } from './context/GlobalState';

function App() {
  return (
    <GlobalStateProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/triage" element={<AITriage />} />
            <Route path="/care" element={<CareHub />} />
            <Route path="/pharmacy" element={<PharmacyHub />} />
            <Route path="/vault" element={<HealthVault />} />
            <Route path="/insurance" element={<InsurancePortal />} />
            <Route path="/specialized-care" element={<SpecializedCare />} />
          </Routes>
        </Layout>
      </Router>
    </GlobalStateProvider>
  );
}

export default App;
