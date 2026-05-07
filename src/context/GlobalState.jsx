import React, { createContext, useContext, useState } from 'react';

const GlobalStateContext = createContext();

export const GlobalStateProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Neithen',
    careStatus: 'All Clear',
    medConsistency: 85,
    nextDose: 'Lipitor (10mg) at 8:00 PM'
  });

  const [activeRoute, setActiveRoute] = useState(null); // 'triage', 'care', 'pharmacy'
  
  const [vitals, setVitals] = useState({
    bp: { value: '128/84', history: [120, 125, 122, 130, 128, 124, 128] },
    glucose: { value: '5.8', history: [5.5, 5.7, 5.6, 5.9, 5.8, 5.7, 5.8] },
    weight: { value: '72', history: [71.5, 71.8, 72.0, 72.2, 72.1, 72.0, 72.0] }
  });

  const [orders, setOrders] = useState([]);
  const [activeDelivery, setActiveDelivery] = useState(null);

  const [insurance, setInsurance] = useState({
    policyNumber: 'CR-8829-9910',
    validThru: '12/26',
    claims: [
      { id: 1, title: 'Lab Sample Collection', date: '04 May', amount: '$25.00', status: 'Paid' }
    ]
  });

  const addVital = (type, value) => {
    setVitals(prev => ({
      ...prev,
      [type]: {
        value: value,
        history: [...prev[type].history, parseFloat(value)].slice(-7)
      }
    }));
  };

  const startDelivery = (med) => {
    const newOrder = {
      id: `CR-${Math.floor(Math.random() * 10000)}`,
      item: med,
      status: 'In Transit',
      eta: '15 mins',
      rider: { name: 'David', phone: '+254 712 345 678', otp: '4921' }
    };
    setOrders(prev => [newOrder, ...prev]);
    setActiveDelivery(newOrder);
  };

  const setCareRoute = (route) => {
    setActiveRoute(route);
    setUser(prev => ({
      ...prev,
      careStatus: route ? 'Action Needed' : 'All Clear'
    }));
  };

  return (
    <GlobalStateContext.Provider value={{
      user,
      activeRoute,
      vitals,
      orders,
      activeDelivery,
      insurance,
      addVital,
      startDelivery,
      setCareRoute,
      setInsurance
    }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = () => useContext(GlobalStateContext);
