/**
 * Bayesian Triage Engine — Uganda Healthcare Context
 * Covers ~90% of conditions driving hospital visits in Uganda.
 * Priors are approximate prevalence weights for OPD presentation.
 * Likelihoods: P(Symptom | Condition) based on clinical literature.
 *
 * DISCLAIMER: For prototype/demonstration purposes only.
 */

// ============================================================
// CONFIGURATION & CONSTANTS
// ============================================================

export const RED_FLAGS = ['stiff_neck', 'chest_pain', 'short_breath', 'confusion', 'bloody_stool'];

export const SYMPTOM_CLUSTERS = {
  'cough': ['chest_pain', 'short_breath'],
  'diarrhea_sym': ['vomiting', 'abdominal_pain', 'bloody_stool'],
  'fever': ['body_aches', 'headache', 'fatigue', 'night_sweats'],
  'painful_urination': ['abdominal_pain', 'bloody_stool']
};

const PENALTY_MULTIPLIER = 1.6; // More aggressive rule-out for "No" answers

// ============================================================
// CONDITIONS — 25 conditions covering ~90% of Uganda OPD visits
// ============================================================
export const CONDITIONS = [
  // Infectious / Tropical
  { id: 'malaria',          name: 'Malaria',                        prior: 0.18, careLevel: 'General',   category: 'Infectious' },
  { id: 'typhoid',          name: 'Typhoid Fever',                  prior: 0.06, careLevel: 'General',   category: 'Infectious' },
  { id: 'pneumonia',        name: 'Pneumonia',                      prior: 0.07, careLevel: 'Urgent',    category: 'Respiratory' },
  { id: 'urti',             name: 'Upper Respiratory Infection',    prior: 0.10, careLevel: 'Self-Care', category: 'Respiratory' },
  { id: 'tb',               name: 'Tuberculosis (TB)',              prior: 0.03, careLevel: 'Urgent',    category: 'Infectious' },
  { id: 'hiv_oi',           name: 'HIV / Opportunistic Infection',  prior: 0.04, careLevel: 'Urgent',    category: 'Infectious' },
  { id: 'diarrhea',         name: 'Acute Diarrheal Disease',        prior: 0.08, careLevel: 'General',   category: 'GI' },
  { id: 'cholera',          name: 'Cholera',                        prior: 0.01, careLevel: 'Emergency', category: 'GI' },
  { id: 'uti',              name: 'Urinary Tract Infection',        prior: 0.05, careLevel: 'Routine',   category: 'Urogenital' },
  { id: 'meningitis',       name: 'Meningitis',                     prior: 0.01, careLevel: 'Emergency', category: 'Neurological' },
  { id: 'measles',          name: 'Measles',                        prior: 0.01, careLevel: 'General',   category: 'Infectious' },
  { id: 'intestinal_worms', name: 'Intestinal Worms',               prior: 0.04, careLevel: 'Routine',   category: 'GI' },
  { id: 'skin_infection',   name: 'Skin Infection / Fungal',        prior: 0.03, careLevel: 'Routine',   category: 'Dermatology' },
  { id: 'sti',              name: 'Sexually Transmitted Infection',  prior: 0.02, careLevel: 'Routine',   category: 'Urogenital' },
  // Chronic / NCD
  { id: 'hypertension',     name: 'Hypertension Crisis',            prior: 0.03, careLevel: 'Urgent',    category: 'Cardiovascular' },
  { id: 'diabetes_comp',    name: 'Diabetes Complication',          prior: 0.02, careLevel: 'Urgent',    category: 'Endocrine' },
  { id: 'peptic_ulcer',     name: 'Peptic Ulcer Disease',           prior: 0.04, careLevel: 'General',   category: 'GI' },
  { id: 'asthma_copd',      name: 'Asthma / COPD Exacerbation',    prior: 0.02, careLevel: 'Urgent',    category: 'Respiratory' },
  { id: 'sickle_cell',      name: 'Sickle Cell Crisis',             prior: 0.01, careLevel: 'Emergency', category: 'Hematology' },
  { id: 'anemia',           name: 'Severe Anemia',                  prior: 0.03, careLevel: 'Urgent',    category: 'Hematology' },
  // Other common
  { id: 'migraine',         name: 'Migraine / Tension Headache',    prior: 0.03, careLevel: 'Self-Care', category: 'Neurological' },
  { id: 'trauma',           name: 'Injury / Trauma',                prior: 0.03, careLevel: 'Emergency', category: 'Trauma' },
  { id: 'ear_infection',    name: 'Ear Infection (Otitis)',          prior: 0.02, careLevel: 'Routine',   category: 'ENT' },
  { id: 'eye_infection',    name: 'Eye Infection / Conjunctivitis', prior: 0.02, careLevel: 'Routine',   category: 'Ophthalmology' },
  { id: 'covid',            name: 'COVID-19',                       prior: 0.02, careLevel: 'General',   category: 'Respiratory' },
];

// ============================================================
// SYMPTOMS — 20 key discriminating symptoms
// ============================================================
export const SYMPTOMS = [
  {
    id: 'fever', name: 'Fever',
    likelihoods: { malaria:0.95, typhoid:0.92, pneumonia:0.85, urti:0.40, tb:0.70, hiv_oi:0.60, diarrhea:0.40, cholera:0.30, uti:0.50, meningitis:0.90, measles:0.95, intestinal_worms:0.15, skin_infection:0.20, sti:0.10, hypertension:0.05, diabetes_comp:0.10, peptic_ulcer:0.05, asthma_copd:0.10, sickle_cell:0.70, anemia:0.30, migraine:0.05, trauma:0.15, ear_infection:0.40, eye_infection:0.15, covid:0.75 }
  },
  {
    id: 'headache', name: 'Severe Headache',
    likelihoods: { malaria:0.80, typhoid:0.75, pneumonia:0.40, urti:0.50, tb:0.30, hiv_oi:0.40, diarrhea:0.20, cholera:0.15, uti:0.20, meningitis:0.95, measles:0.40, intestinal_worms:0.10, skin_infection:0.05, sti:0.05, hypertension:0.70, diabetes_comp:0.30, peptic_ulcer:0.15, asthma_copd:0.10, sickle_cell:0.60, anemia:0.50, migraine:0.98, trauma:0.60, ear_infection:0.20, eye_infection:0.30, covid:0.55 }
  },
  {
    id: 'cough', name: 'Persistent Cough',
    likelihoods: { malaria:0.10, typhoid:0.10, pneumonia:0.90, urti:0.85, tb:0.95, hiv_oi:0.50, diarrhea:0.05, cholera:0.02, uti:0.02, meningitis:0.05, measles:0.60, intestinal_worms:0.02, skin_infection:0.02, sti:0.02, hypertension:0.05, diabetes_comp:0.05, peptic_ulcer:0.02, asthma_copd:0.95, sickle_cell:0.10, anemia:0.10, migraine:0.02, trauma:0.10, ear_infection:0.05, eye_infection:0.02, covid:0.90 }
  },
  {
    id: 'chest_pain', name: 'Chest Pain / Tightness',
    likelihoods: { malaria:0.05, typhoid:0.05, pneumonia:0.60, urti:0.10, tb:0.40, hiv_oi:0.15, diarrhea:0.02, cholera:0.02, uti:0.02, meningitis:0.02, measles:0.05, intestinal_worms:0.02, skin_infection:0.02, sti:0.02, hypertension:0.30, diabetes_comp:0.15, peptic_ulcer:0.30, asthma_copd:0.80, sickle_cell:0.50, anemia:0.20, migraine:0.02, trauma:0.40, ear_infection:0.02, eye_infection:0.02, covid:0.30 }
  },
  {
    id: 'short_breath', name: 'Difficulty Breathing',
    likelihoods: { malaria:0.10, typhoid:0.05, pneumonia:0.85, urti:0.15, tb:0.50, hiv_oi:0.30, diarrhea:0.05, cholera:0.10, uti:0.02, meningitis:0.10, measles:0.15, intestinal_worms:0.02, skin_infection:0.02, sti:0.02, hypertension:0.20, diabetes_comp:0.20, peptic_ulcer:0.02, asthma_copd:0.95, sickle_cell:0.40, anemia:0.50, migraine:0.02, trauma:0.30, ear_infection:0.02, eye_infection:0.02, covid:0.70 }
  },
  {
    id: 'diarrhea_sym', name: 'Diarrhea (Watery/Bloody)',
    likelihoods: { malaria:0.15, typhoid:0.40, pneumonia:0.05, urti:0.05, tb:0.10, hiv_oi:0.40, diarrhea:0.98, cholera:0.99, uti:0.05, meningitis:0.05, measles:0.20, intestinal_worms:0.40, skin_infection:0.02, sti:0.05, hypertension:0.02, diabetes_comp:0.05, peptic_ulcer:0.10, asthma_copd:0.02, sickle_cell:0.10, anemia:0.05, migraine:0.05, trauma:0.02, ear_infection:0.02, eye_infection:0.02, covid:0.20 }
  },
  {
    id: 'vomiting', name: 'Nausea / Vomiting',
    likelihoods: { malaria:0.60, typhoid:0.50, pneumonia:0.15, urti:0.10, tb:0.20, hiv_oi:0.30, diarrhea:0.70, cholera:0.90, uti:0.20, meningitis:0.70, measles:0.20, intestinal_worms:0.30, skin_infection:0.02, sti:0.05, hypertension:0.15, diabetes_comp:0.40, peptic_ulcer:0.60, asthma_copd:0.05, sickle_cell:0.40, anemia:0.20, migraine:0.55, trauma:0.20, ear_infection:0.10, eye_infection:0.05, covid:0.25 }
  },
  {
    id: 'abdominal_pain', name: 'Abdominal / Stomach Pain',
    likelihoods: { malaria:0.40, typhoid:0.70, pneumonia:0.10, urti:0.05, tb:0.15, hiv_oi:0.25, diarrhea:0.80, cholera:0.70, uti:0.40, meningitis:0.10, measles:0.10, intestinal_worms:0.70, skin_infection:0.02, sti:0.15, hypertension:0.05, diabetes_comp:0.20, peptic_ulcer:0.95, asthma_copd:0.02, sickle_cell:0.60, anemia:0.15, migraine:0.10, trauma:0.30, ear_infection:0.02, eye_infection:0.02, covid:0.10 }
  },
  {
    id: 'body_aches', name: 'Body / Joint Aches',
    likelihoods: { malaria:0.85, typhoid:0.60, pneumonia:0.50, urti:0.40, tb:0.40, hiv_oi:0.50, diarrhea:0.15, cholera:0.20, uti:0.10, meningitis:0.40, measles:0.50, intestinal_worms:0.05, skin_infection:0.05, sti:0.10, hypertension:0.10, diabetes_comp:0.15, peptic_ulcer:0.05, asthma_copd:0.10, sickle_cell:0.90, anemia:0.30, migraine:0.20, trauma:0.80, ear_infection:0.05, eye_infection:0.05, covid:0.70 }
  },
  {
    id: 'fatigue', name: 'Extreme Fatigue / Weakness',
    likelihoods: { malaria:0.80, typhoid:0.75, pneumonia:0.60, urti:0.30, tb:0.80, hiv_oi:0.85, diarrhea:0.50, cholera:0.70, uti:0.30, meningitis:0.50, measles:0.40, intestinal_worms:0.30, skin_infection:0.10, sti:0.10, hypertension:0.20, diabetes_comp:0.60, peptic_ulcer:0.20, asthma_copd:0.30, sickle_cell:0.80, anemia:0.95, migraine:0.30, trauma:0.40, ear_infection:0.10, eye_infection:0.10, covid:0.70 }
  },
  {
    id: 'rash', name: 'Skin Rash / Itching',
    likelihoods: { malaria:0.10, typhoid:0.20, pneumonia:0.02, urti:0.05, tb:0.05, hiv_oi:0.30, diarrhea:0.05, cholera:0.02, uti:0.05, meningitis:0.15, measles:0.95, intestinal_worms:0.15, skin_infection:0.95, sti:0.40, hypertension:0.02, diabetes_comp:0.10, peptic_ulcer:0.02, asthma_copd:0.05, sickle_cell:0.05, anemia:0.05, migraine:0.02, trauma:0.10, ear_infection:0.02, eye_infection:0.05, covid:0.10 }
  },
  {
    id: 'weight_loss', name: 'Unexplained Weight Loss',
    likelihoods: { malaria:0.10, typhoid:0.15, pneumonia:0.10, urti:0.02, tb:0.85, hiv_oi:0.90, diarrhea:0.15, cholera:0.10, uti:0.05, meningitis:0.05, measles:0.05, intestinal_worms:0.20, skin_infection:0.02, sti:0.05, hypertension:0.02, diabetes_comp:0.60, peptic_ulcer:0.15, asthma_copd:0.05, sickle_cell:0.10, anemia:0.20, migraine:0.02, trauma:0.02, ear_infection:0.02, eye_infection:0.02, covid:0.10 }
  },
  {
    id: 'night_sweats', name: 'Night Sweats',
    likelihoods: { malaria:0.50, typhoid:0.30, pneumonia:0.20, urti:0.05, tb:0.90, hiv_oi:0.70, diarrhea:0.05, cholera:0.05, uti:0.05, meningitis:0.20, measles:0.10, intestinal_worms:0.05, skin_infection:0.02, sti:0.05, hypertension:0.05, diabetes_comp:0.15, peptic_ulcer:0.05, asthma_copd:0.05, sickle_cell:0.20, anemia:0.10, migraine:0.02, trauma:0.02, ear_infection:0.02, eye_infection:0.02, covid:0.15 }
  },
  {
    id: 'painful_urination', name: 'Painful / Frequent Urination',
    likelihoods: { malaria:0.05, typhoid:0.05, pneumonia:0.02, urti:0.02, tb:0.05, hiv_oi:0.10, diarrhea:0.05, cholera:0.02, uti:0.95, meningitis:0.02, measles:0.02, intestinal_worms:0.05, skin_infection:0.02, sti:0.60, hypertension:0.05, diabetes_comp:0.40, peptic_ulcer:0.02, asthma_copd:0.02, sickle_cell:0.05, anemia:0.02, migraine:0.02, trauma:0.05, ear_infection:0.02, eye_infection:0.02, covid:0.02 }
  },
  {
    id: 'stiff_neck', name: 'Stiff Neck',
    likelihoods: { malaria:0.15, typhoid:0.10, pneumonia:0.05, urti:0.05, tb:0.10, hiv_oi:0.10, diarrhea:0.02, cholera:0.02, uti:0.02, meningitis:0.95, measles:0.10, intestinal_worms:0.02, skin_infection:0.02, sti:0.02, hypertension:0.10, diabetes_comp:0.02, peptic_ulcer:0.02, asthma_copd:0.02, sickle_cell:0.05, anemia:0.02, migraine:0.30, trauma:0.30, ear_infection:0.02, eye_infection:0.02, covid:0.05 }
  },
  {
    id: 'red_eyes', name: 'Red / Watery Eyes',
    likelihoods: { malaria:0.10, typhoid:0.05, pneumonia:0.05, urti:0.20, tb:0.05, hiv_oi:0.10, diarrhea:0.02, cholera:0.02, uti:0.02, meningitis:0.10, measles:0.85, intestinal_worms:0.02, skin_infection:0.05, sti:0.10, hypertension:0.05, diabetes_comp:0.05, peptic_ulcer:0.02, asthma_copd:0.05, sickle_cell:0.10, anemia:0.15, migraine:0.15, trauma:0.20, ear_infection:0.05, eye_infection:0.95, covid:0.15 }
  },
  {
    id: 'ear_pain', name: 'Ear Pain / Discharge',
    likelihoods: { malaria:0.05, typhoid:0.02, pneumonia:0.05, urti:0.20, tb:0.02, hiv_oi:0.05, diarrhea:0.02, cholera:0.02, uti:0.02, meningitis:0.10, measles:0.15, intestinal_worms:0.02, skin_infection:0.05, sti:0.02, hypertension:0.02, diabetes_comp:0.02, peptic_ulcer:0.02, asthma_copd:0.02, sickle_cell:0.02, anemia:0.02, migraine:0.10, trauma:0.15, ear_infection:0.95, eye_infection:0.05, covid:0.05 }
  },
  {
    id: 'swollen_limbs', name: 'Swollen Limbs / Joints',
    likelihoods: { malaria:0.10, typhoid:0.05, pneumonia:0.05, urti:0.02, tb:0.05, hiv_oi:0.10, diarrhea:0.02, cholera:0.05, uti:0.05, meningitis:0.02, measles:0.05, intestinal_worms:0.05, skin_infection:0.20, sti:0.10, hypertension:0.15, diabetes_comp:0.25, peptic_ulcer:0.02, asthma_copd:0.02, sickle_cell:0.70, anemia:0.10, migraine:0.02, trauma:0.70, ear_infection:0.02, eye_infection:0.02, covid:0.05 }
  },
  {
    id: 'bloody_stool', name: 'Blood in Stool / Urine',
    likelihoods: { malaria:0.05, typhoid:0.20, pneumonia:0.02, urti:0.02, tb:0.10, hiv_oi:0.15, diarrhea:0.30, cholera:0.10, uti:0.30, meningitis:0.02, measles:0.02, intestinal_worms:0.25, skin_infection:0.02, sti:0.15, hypertension:0.02, diabetes_comp:0.05, peptic_ulcer:0.50, asthma_copd:0.02, sickle_cell:0.20, anemia:0.15, migraine:0.02, trauma:0.20, ear_infection:0.02, eye_infection:0.02, covid:0.02 }
  },
  {
    id: 'confusion', name: 'Confusion / Altered Consciousness',
    likelihoods: { malaria:0.30, typhoid:0.15, pneumonia:0.15, urti:0.02, tb:0.10, hiv_oi:0.20, diarrhea:0.10, cholera:0.20, uti:0.05, meningitis:0.80, measles:0.10, intestinal_worms:0.02, skin_infection:0.02, sti:0.02, hypertension:0.40, diabetes_comp:0.50, peptic_ulcer:0.02, asthma_copd:0.10, sickle_cell:0.20, anemia:0.30, migraine:0.10, trauma:0.50, ear_infection:0.02, eye_infection:0.02, covid:0.10 }
  },
];

// ============================================================
// BAYESIAN INFERENCE
// ============================================================

/**
 * Calculates posterior probabilities using Naive Bayes.
 * P(C|S1,S2,...) proportional to P(C) * Product(P(Si|C))
 */
export const calculatePosteriors = (evidence) => {
  let emergencyOverride = false;

  // Check for immediate red flags
  Object.keys(evidence).forEach(id => {
    if (evidence[id] === true && RED_FLAGS.includes(id)) {
      emergencyOverride = true;
    }
  });

  let totals = CONDITIONS.map(condition => {
    let logLikelihood = Math.log(condition.prior);

    Object.keys(evidence).forEach(symptomId => {
      const symptom = SYMPTOMS.find(s => s.id === symptomId);
      if (!symptom) return;

      const p = symptom.likelihoods[condition.id] ?? 0.05;

      if (evidence[symptomId] === true) {
        logLikelihood += Math.log(p);
      } else {
        // Apply Penalty Multiplier to more aggressively rule out
        logLikelihood += Math.log(1 - p) * PENALTY_MULTIPLIER;
      }
    });

    return {
      ...condition,
      logPosterior: logLikelihood
    };
  });

  // Convert from log space & normalize
  const maxLog = Math.max(...totals.map(c => c.logPosterior));
  totals = totals.map(c => ({
    ...c,
    posterior: Math.exp(c.logPosterior - maxLog)
  }));

  const sumPosteriors = totals.reduce((sum, c) => sum + c.posterior, 0);

  const results = totals.map(c => ({
    ...c,
    probability: c.posterior / (sumPosteriors || 1)
  })).sort((a, b) => b.probability - a.probability);

  return { results, emergencyOverride };
};

/**
 * Selects the next best symptom to ask about using
 * maximum expected information gain (entropy reduction).
 */
export const getNextBestSymptom = (evidence) => {
  const asked = Object.keys(evidence);
  const remaining = SYMPTOMS.filter(s => !asked.includes(s.id));

  if (remaining.length === 0) return null;

  const { results: currentPosteriors } = calculatePosteriors(evidence);

  let bestSymptom = null;
  let bestGain = -Infinity;

  // Identify active clusters (symptoms that are part of a cluster where user said YES)
  const activeClusterSymptoms = [];
  asked.forEach(id => {
    if (evidence[id] === true && SYMPTOM_CLUSTERS[id]) {
      activeClusterSymptoms.push(...SYMPTOM_CLUSTERS[id]);
    }
  });

  for (const symptom of remaining) {
    // Simulate answering YES
    const yesEvidence = { ...evidence, [symptom.id]: true };
    const { results: yesPosteriors } = calculatePosteriors(yesEvidence);
    const yesEntropy = calcEntropy(yesPosteriors);

    // Simulate answering NO
    const noEvidence = { ...evidence, [symptom.id]: false };
    const { results: noPosteriors } = calculatePosteriors(noEvidence);
    const noEntropy = calcEntropy(noPosteriors);

    // Weighted expected entropy
    const pSymptomYes = currentPosteriors.reduce(
      (sum, c) => sum + c.probability * (symptom.likelihoods[c.id] ?? 0.05), 0
    );
    const expectedEntropy = pSymptomYes * yesEntropy + (1 - pSymptomYes) * noEntropy;

    const currentEntropy = calcEntropy(currentPosteriors);
    let gain = currentEntropy - expectedEntropy;

    // Cluster Boost: Nudge symptoms that are related to existing "Yes" symptoms
    if (activeClusterSymptoms.includes(symptom.id)) {
      gain *= 1.4; 
    }

    if (gain > bestGain) {
      bestGain = gain;
      bestSymptom = symptom;
    }
  }

  return bestSymptom;
};

function calcEntropy(posteriors) {
  let entropy = 0;
  for (const c of posteriors) {
    if (c.probability > 0) {
      entropy -= c.probability * Math.log2(c.probability);
    }
  }
  return entropy;
}
