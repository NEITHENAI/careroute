import React, { useState, useEffect, useRef } from 'react';
import { Bot, AlertCircle, RefreshCw, ChevronRight, Activity, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { calculatePosteriors, getNextBestSymptom, SYMPTOMS } from '../utils/triageEngine';
import { useGlobalState } from '../context/GlobalState';

const MAX_QUESTIONS = 8;

const CARE_LEVEL_COLORS = {
  'Emergency': '#ef4444',
  'Urgent': '#f59e0b',
  'General': '#3b82f6',
  'Routine': '#10b981',
  'Self-Care': '#8b5cf6',
};

const AITriage = () => {
  const navigate = useNavigate();
  const { setCareRoute } = useGlobalState();

  const { results: initialResults } = calculatePosteriors({});
  const firstSymptom = getNextBestSymptom({});

  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: `Hello! I'm your CareRoute Navigator. I'll ask you a series of questions to help assess your symptoms. Let's begin.\n\nAre you experiencing ${firstSymptom.name.toLowerCase()}?` }
  ]);
  const [evidence, setEvidence] = useState({});
  const [results, setResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentSymptom, setCurrentSymptom] = useState(firstSymptom);
  const [isFinished, setIsFinished] = useState(false);
  const [questionCount, setQuestionCount] = useState(1);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleAnswer = (val) => {
    const newEvidence = { ...evidence, [currentSymptom.id]: val };
    setEvidence(newEvidence);

    const userMsg = { id: Date.now(), type: 'user', text: val ? "Yes" : "No" };
    setMessages(prev => [...prev, userMsg]);
    setIsProcessing(true);

    setTimeout(() => {
      const { results: newResults, emergencyOverride } = calculatePosteriors(newEvidence);
      setResults(newResults);

      const nextSymptom = getNextBestSymptom(newEvidence);
      const topConfidence = newResults[0].probability;
      const newCount = questionCount + 1;

      if (emergencyOverride) {
        setIsFinished(true);
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          type: 'bot', 
          text: "⚠️ EMERGENCY RED FLAG DETECTED.\n\nYour symptoms indicate a potentially life-threatening condition. Please stop this assessment and seek immediate medical attention or call emergency services.", 
          isResult: true,
          isEmergency: true
        }]);
        return;
      }

      // Stop if: high confidence, max questions reached, or no more symptoms
      if (!nextSymptom || topConfidence >= 0.85 || newCount > MAX_QUESTIONS) {
        setIsFinished(true);
        const top = newResults[0];
        const second = newResults[1];
        let summary = `Assessment complete.\n\n`;
        summary += `Most likely: ${top.name} (${Math.round(top.probability * 100)}%)\n`;
        if (second && second.probability > 0.15) {
          summary += `Also possible: ${second.name} (${Math.round(second.probability * 100)}%)\n`;
        }
        summary += `\nRecommendation: ${top.careLevel} Care`;
        setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: summary, isResult: true }]);
      } else {
        setCurrentSymptom(nextSymptom);
        setQuestionCount(newCount);
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          type: 'bot',
          text: `Are you experiencing ${nextSymptom.name.toLowerCase()}?`
        }]);
      }
      setIsProcessing(false);
    }, 600);
  };

  const resetTriage = () => {
    const first = getNextBestSymptom({});
    setEvidence({});
    setResults([]);
    setIsFinished(false);
    setCurrentSymptom(first);
    setQuestionCount(1);
    setMessages([{ id: 1, type: 'bot', text: `Let's start a new assessment.\n\nAre you experiencing ${first.name.toLowerCase()}?` }]);
  };

  const topResult = results.length > 0 ? results[0] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', gap: '12px' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 style={{ fontSize: '18px', color: 'var(--deep-slate)' }}>AI Triage</h2>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
              Bayesian Engine &middot; Question {questionCount}/{MAX_QUESTIONS}
            </p>
          </div>
        </div>
        <button onClick={resetTriage} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <RefreshCw size={18} />
        </button>
      </header>

      {/* Probability Dashboard */}
      {results.length > 0 && (
        <div className="card" style={{ padding: '16px', backgroundColor: 'white', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--deep-slate)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Diagnostic Confidence</span>
            <Activity size={16} color="var(--navigator-teal)" className="pulse" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {results.slice(0, 4).map((res, i) => (
              <div key={res.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span style={{ fontWeight: i === 0 ? '700' : '500', color: i === 0 ? 'var(--deep-slate)' : 'var(--text-secondary)' }}>
                    {res.name}
                    {i === 0 && <span style={{ marginLeft: '8px', fontSize: '10px', padding: '2px 8px', borderRadius: '12px', backgroundColor: CARE_LEVEL_COLORS[res.careLevel] || '#94a3b8', color: 'white', fontWeight: 'bold' }}>{res.careLevel}</span>}
                  </span>
                  <span style={{ fontWeight: '800', color: i === 0 ? 'var(--navigator-teal)' : '#94a3b8' }}>{Math.round(res.probability * 100)}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${res.probability * 100}%` }}
                    transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                    style={{ height: '100%', background: i === 0 ? `linear-gradient(90deg, ${CARE_LEVEL_COLORS[res.careLevel] || 'var(--navigator-teal)'} 0%, rgba(255,255,255,0.5) 200%)` : '#cbd5e1', borderRadius: '3px' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chat Window */}
      <div
        ref={scrollRef}
        style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', padding: '4px' }}
      >
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                flexShrink: 0,
                alignSelf: m.type === 'bot' ? 'flex-start' : 'flex-end',
                maxWidth: '85%',
                padding: '14px 18px',
                borderRadius: m.type === 'bot' ? '20px 20px 20px 4px' : '20px 20px 4px 20px',
                background: m.type === 'bot' 
                  ? (m.isEmergency ? 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)' : (m.isResult ? 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)' : 'white')) 
                  : 'linear-gradient(135deg, var(--navigator-teal) 0%, #0d9488 100%)',
                color: m.isEmergency ? '#991b1b' : (m.type === 'bot' ? 'var(--deep-slate)' : 'white'),
                boxShadow: m.type === 'bot' ? '0 4px 15px rgba(0,0,0,0.05)' : '0 4px 15px rgba(13, 148, 136, 0.3)',
                fontSize: '14px',
                lineHeight: '1.6',
                border: m.isEmergency ? '2px solid #ef4444' : (m.isResult ? '1px solid #bbf7d0' : (m.type === 'bot' ? '1px solid #f1f5f9' : 'none')),
                whiteSpace: 'pre-line',
                display: 'flex',
                gap: '10px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {m.type === 'bot' && <Bot size={18} style={{ marginTop: '2px', flexShrink: 0, color: m.isResult ? '#16a34a' : 'var(--navigator-teal)' }} />}
              <span style={{ zIndex: 1 }}>{m.text}</span>
            </motion.div>
          ))}
          {isProcessing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'flex-start', padding: '12px 20px', backgroundColor: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#94a3b8', animation: 'pulse 1s infinite' }} />
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#94a3b8', animation: 'pulse 1s infinite 0.2s' }} />
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#94a3b8', animation: 'pulse 1s infinite 0.4s' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Bar */}
      <div style={{ paddingBottom: '10px' }}>
        {!isFinished ? (
          <div style={{ display: 'flex', gap: '12px' }}>
            <motion.button
              disabled={isProcessing}
              onClick={() => handleAnswer(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
              style={{ flex: 1, backgroundColor: 'white', color: 'var(--navigator-teal)', border: '2px solid var(--navigator-teal)', opacity: isProcessing ? 0.5 : 1, fontWeight: '700' }}
            >
              Yes, I am
            </motion.button>
            <motion.button
              disabled={isProcessing}
              onClick={() => handleAnswer(false)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
              style={{ flex: 1, opacity: isProcessing ? 0.5 : 1, background: 'linear-gradient(135deg, var(--navigator-teal) 0%, #0f766e 100%)', border: 'none', fontWeight: '700' }}
            >
              No, I'm not
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="card"
            style={{
              backgroundColor: topResult ? (CARE_LEVEL_COLORS[topResult.careLevel] || 'var(--deep-slate)') : 'var(--deep-slate)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <p style={{ fontSize: '10px', opacity: 0.8, textTransform: 'uppercase' }}>Recommended Route</p>
              <p style={{ fontSize: '15px', fontWeight: '600' }}>{topResult?.careLevel} Care</p>
            </div>
            <button
              onClick={() => {
                setCareRoute(topResult?.careLevel);
                navigate(topResult?.careLevel === 'Emergency' ? '/' : '/care');
              }}
              style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '12px', padding: '8px 16px', color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
            >
              Go <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </div>

      {/* Disclaimer */}
      <div style={{ display: 'flex', gap: '8px', padding: '10px', backgroundColor: '#fff5f5', borderRadius: '12px', border: '1px solid #feb2b2' }}>
        <AlertCircle size={14} color="var(--emergency-red)" style={{ flexShrink: 0, marginTop: '1px' }} />
        <p style={{ fontSize: '10px', color: '#9b2c2c', lineHeight: '1.4' }}>
          This is a screening tool only. If you have severe symptoms, call emergency services immediately.
        </p>
      </div>
    </div>
  );
};

export default AITriage;
