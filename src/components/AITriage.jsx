import React, { useState } from 'react';
import { Send, User, Bot, ChevronLeft, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import { useGlobalState } from '../context/GlobalState';

const AITriage = () => {
  const navigate = useNavigate();
  const { setCareRoute } = useGlobalState();
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello Neithen, I am your Care Navigator. How are you feeling today?' }
  ]);
  const [input, setInput] = useState('');
  const [step, setStep] = useState('initial');

  const handleSend = (textInput) => {
    const text = textInput || input;
    if (!text.trim()) return;
    
    const newUserMsg = { id: Date.now(), type: 'user', text };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');

    setTimeout(() => {
      let botResponse;
      if (step === 'initial') {
        botResponse = { 
          id: Date.now() + 1, 
          type: 'bot', 
          text: 'I see. Are you experiencing any chest pain or difficulty breathing?',
          options: ['Yes, a little', 'No, just a headache', 'Not really']
        };
        setStep('symptoms');
      } else if (step === 'symptoms') {
        if (text.includes('Yes')) {
          botResponse = { 
            id: Date.now() + 1, 
            type: 'bot', 
            text: 'This sounds urgent. I am sharing your location with an emergency clinician. Please stay calm.',
            route: 'Emergency'
          };
          setCareRoute('Emergency Dispatch');
        } else {
          botResponse = { 
            id: Date.now() + 1, 
            type: 'bot', 
            text: 'I understand. Based on your symptoms, I recommend Route 1: Home Clinician Visit. Would you like me to book that for you?',
            options: ['Yes, Book Now', 'Show More Options'],
            route: 'Clinician'
          };
          setCareRoute('Clinician Visit');
        }
        setStep('recommendation');
      } else if (step === 'recommendation') {
        if (text === 'Yes, Book Now') {
          botResponse = { 
            id: Date.now() + 1, 
            type: 'bot', 
            text: 'Perfect! I have booked Dr. Sarah Jenkins for you. She will arrive in 12 minutes.',
          };
          setTimeout(() => navigate('/care'), 2000);
        } else {
          botResponse = { id: Date.now() + 1, type: 'bot', text: 'Okay, let me know if you need anything else.' };
        }
      }
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <ChevronLeft size={24} />
        </button>
        <h2 style={{ fontSize: '18px' }}>AI Triage</h2>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', padding: '10px' }}>
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, x: msg.type === 'bot' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{
                alignSelf: msg.type === 'bot' ? 'flex-start' : 'flex-end',
                maxWidth: '80%',
                display: 'flex',
                gap: '8px',
                flexDirection: msg.type === 'bot' ? 'row' : 'row-reverse'
              }}
            >
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                backgroundColor: msg.type === 'bot' ? (msg.route === 'Emergency' ? 'var(--emergency-red)' : 'var(--navigator-teal)') : 'var(--deep-slate)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0
              }}>
                {msg.type === 'bot' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div>
                <div style={{ 
                  backgroundColor: msg.type === 'bot' ? (msg.route === 'Emergency' ? '#fee2e2' : '#f1f5f9') : 'var(--navigator-teal)',
                  color: msg.type === 'bot' ? 'var(--deep-slate)' : 'white',
                  padding: '12px 16px',
                  borderRadius: msg.type === 'bot' ? '0 16px 16px 16px' : '16px 0 16px 16px',
                  fontSize: '14px',
                  boxShadow: 'var(--shadow-sm)',
                  border: msg.route === 'Emergency' ? '1px solid var(--emergency-red)' : 'none'
                }}>
                  {msg.text}
                </div>
                {msg.options && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                    {msg.options.map(opt => (
                      <button 
                        key={opt}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '20px',
                          border: '1px solid var(--navigator-teal)',
                          backgroundColor: 'white',
                          color: 'var(--navigator-teal)',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: 'pointer'
                        }}
                        onClick={() => handleSend(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div style={{ 
        padding: '16px', 
        backgroundColor: 'white', 
        borderTop: '1px solid #e2e8f0',
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      }}>
        <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
          <Camera size={24} />
        </button>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Describe your symptoms..."
          style={{
            flex: 1,
            border: '1px solid #e2e8f0',
            borderRadius: '24px',
            padding: '10px 16px',
            outline: 'none',
            fontSize: '14px'
          }}
        />
        <button 
          onClick={() => handleSend()}
          style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--navigator-teal)', 
            border: 'none', 
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default AITriage;
