import { Router } from "express";
import { CheckSymptomsBody } from "@workspace/api-zod";

const router = Router();

interface SymptomRule {
  keywords: string[];
  illness: string;
  care: string;
  severity: "mild" | "moderate" | "severe";
  emergency: boolean;
}

const symptomRules: SymptomRule[] = [
  {
    keywords: ["chest pain", "heart attack", "chest tightness", "left arm pain", "difficulty breathing", "shortness of breath", "stroke", "unconscious", "not breathing"],
    illness: "Possible Cardiac Emergency or Severe Respiratory Distress",
    care: "Call emergency services (911) immediately. Do not wait. Keep the person calm and still.",
    severity: "severe",
    emergency: true,
  },
  {
    keywords: ["fever", "high temperature", "chills", "sweating", "body ache", "fatigue", "headache", "cough", "sore throat", "runny nose"],
    illness: "Flu / Common Cold / Viral Infection",
    care: "Rest, drink plenty of fluids, and take over-the-counter fever reducers. Isolate to avoid spreading. Consult a doctor if fever exceeds 103°F or lasts more than 3 days.",
    severity: "mild",
    emergency: false,
  },
  {
    keywords: ["stomach pain", "abdominal pain", "nausea", "vomiting", "diarrhea", "stomach cramps"],
    illness: "Gastrointestinal Issue (Gastroenteritis / Food Poisoning)",
    care: "Stay hydrated with clear fluids. Avoid solid food initially. Use ORS (oral rehydration solution) if needed. See a doctor if symptoms persist beyond 48 hours.",
    severity: "moderate",
    emergency: false,
  },
  {
    keywords: ["headache", "migraine", "head pain", "throbbing head"],
    illness: "Headache / Migraine",
    care: "Rest in a quiet, dark room. Take OTC pain relievers like ibuprofen or acetaminophen. Stay hydrated. Consult a doctor if headaches are severe or recurrent.",
    severity: "mild",
    emergency: false,
  },
  {
    keywords: ["cough", "dry cough", "wet cough", "phlegm", "mucus", "throat"],
    illness: "Respiratory Tract Infection / Bronchitis",
    care: "Drink warm liquids with honey. Use a humidifier. Avoid smoking. See a doctor if cough lasts more than 2 weeks or is accompanied by blood.",
    severity: "mild",
    emergency: false,
  },
  {
    keywords: ["rash", "itching", "hives", "skin redness", "allergic reaction", "swelling"],
    illness: "Allergic Reaction / Dermatitis",
    care: "Identify and avoid the trigger. Apply cool compresses. Antihistamines may help. Seek immediate care if there is throat swelling or difficulty breathing.",
    severity: "moderate",
    emergency: false,
  },
  {
    keywords: ["back pain", "lower back", "spine pain", "muscle pain", "joint pain"],
    illness: "Musculoskeletal Pain",
    care: "Rest, apply ice/heat alternately, and take OTC pain relievers. Gentle stretching may help. Consult a doctor if pain persists more than a week.",
    severity: "mild",
    emergency: false,
  },
  {
    keywords: ["dizziness", "fainting", "lightheaded", "vertigo", "spinning"],
    illness: "Vertigo / Low Blood Pressure / Dehydration",
    care: "Sit or lie down immediately. Drink water. Avoid sudden movements. If fainting occurs, see a doctor promptly as it can indicate serious underlying conditions.",
    severity: "moderate",
    emergency: false,
  },
  {
    keywords: ["high blood sugar", "diabetes", "excessive thirst", "frequent urination", "blurred vision"],
    illness: "Possible Diabetes / Hyperglycemia",
    care: "Monitor blood sugar levels. Avoid sugary foods. Drink water. Consult a doctor urgently for proper diagnosis and treatment.",
    severity: "moderate",
    emergency: false,
  },
];

router.post("/check", (req, res) => {
  if (!req.session.userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const parsed = CheckSymptomsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const symptomsText = parsed.data.symptoms.toLowerCase();

  let bestMatch: SymptomRule | null = null;
  let bestScore = 0;

  for (const rule of symptomRules) {
    let score = 0;
    for (const keyword of rule.keywords) {
      if (symptomsText.includes(keyword)) {
        score++;
        if (rule.emergency) score += 5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = rule;
    }
  }

  if (!bestMatch || bestScore === 0) {
    res.json({
      possibleIllness: "General Discomfort / Unspecified Symptoms",
      suggestedCare: "Monitor your symptoms. Rest, stay hydrated, and maintain a healthy diet. If symptoms persist or worsen, please consult a healthcare professional.",
      severity: "mild" as const,
      emergency: false,
      disclaimer: "⚠️ This is NOT a medical diagnosis. This tool is for informational purposes only. Always consult a qualified healthcare provider for proper medical advice, diagnosis, and treatment.",
    });
    return;
  }

  res.json({
    possibleIllness: bestMatch.illness,
    suggestedCare: bestMatch.care,
    severity: bestMatch.severity,
    emergency: bestMatch.emergency,
    disclaimer: "⚠️ This is NOT a medical diagnosis. This tool is for informational purposes only. Always consult a qualified healthcare provider for proper medical advice, diagnosis, and treatment.",
  });
});

export default router;
