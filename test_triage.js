import { calculatePosteriors, getNextBestSymptom } from './src/utils/triageEngine.js';

// Test 1: Red Flag (Stiff Neck)
console.log("--- Test 1: Red Flag (Stiff Neck) ---");
const evidence1 = { 'stiff_neck': true };
const { emergencyOverride: override1 } = calculatePosteriors(evidence1);
console.log("Stiff Neck = Yes, Emergency Override:", override1);

// Test 2: Rule-out (No Fever)
console.log("\n--- Test 2: Rule-out (No Fever) ---");
const evidence2 = { 'fever': false };
const { results: results2 } = calculatePosteriors(evidence2);
const malaria2 = results2.find(r => r.id === 'malaria');
console.log("Fever = No, Malaria Probability:", malaria2.probability.toFixed(4));

// Test 3: Clusters (Cough -> Next best)
console.log("\n--- Test 3: Clusters (Cough -> Next best) ---");
const evidence3 = { 'cough': true };
const next3 = getNextBestSymptom(evidence3);
console.log("Cough = Yes, Next best symptom:", next3.name);
