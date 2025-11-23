import { VaccineDetail } from "./types";

export const APP_NAME = "VaxGuide";

// Initial fallback data or static references to speed up demo if API is slow
export const CORE_VACCINES_LIST = [
  "DTaP (Diphtheria, Tetanus, Pertussis)",
  "MMR (Measles, Mumps, Rubella)",
  "Hepatitis B",
  "IPV (Polio)",
  "Hib (Haemophilus influenzae type b)",
  "PCV13 (Pneumococcal Conjugate)",
  "Rotavirus"
];

export const VACCINE_SYSTEM_INSTRUCTION = `
You are a helpful vaccine information assistant that provides organized, factual information about childhood vaccines in the United States. 
Adhere strictly to US CDC guidelines and medical consensus.
Ensure all information is presented clearly for parents.
`;

// Fallback data in case of API failure to ensure app is reviewable
export const FALLBACK_VACCINE_DATA: VaccineDetail = {
  name: "MMR (Measles, Mumps, Rubella)",
  prevents: "Measles, Mumps, and Rubella (German Measles)",
  ingredients: "Live attenuated viruses, gelatin, sorbitol, sucrose",
  schedule: "First dose: 12-15 months; Second dose: 4-6 years",
  sideEffects: ["Sore arm", "Fever", "Mild rash", "Temporary joint pain (rare)"],
  exposure: "Airborne droplets from coughs or sneezes of infected people",
  effectiveness: "97% effective against measles; 88% against mumps; 97% against rubella"
};
