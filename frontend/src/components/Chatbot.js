import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm MedNLP AI Assistant. How can I help you analyze a medical report today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    const userInput = input; // capture before clearing
    setTimeout(() => {
      setIsTyping(false);

      // ─── Comprehensive Medical Knowledge Base ───
      const knowledgeBase = [
        // ── Cardiovascular ──
        { keywords: ['blood pressure', 'hypertension', 'bp'], response: "For elevated blood pressure (hypertension), reduce sodium intake, exercise 30 min/day, manage stress, limit alcohol, and maintain a healthy weight. Medications like ACE inhibitors or ARBs may be prescribed. Please consult your physician." },
        { keywords: ['cholesterol', 'lipid', 'ldl', 'hdl', 'triglyceride'], response: "High cholesterol increases cardiovascular risk. Eat a diet low in saturated fats, rich in omega-3 fatty acids and fiber. Statins (e.g., atorvastatin) are commonly prescribed. Regular lipid panels every 6 months are recommended." },
        { keywords: ['heart', 'cardiac', 'chest pain', 'angina', 'palpitation'], response: "Heart health is critical. If you experience crushing chest pain, call emergency services immediately! For general heart care, maintain a Mediterranean diet, exercise regularly, and get annual cardiac check-ups including ECG/EKG." },
        { keywords: ['stroke', 'numbness', 'paralysis', 'tia'], response: "A stroke is a medical emergency! Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 911. Risk factors include hypertension, diabetes, and atrial fibrillation. Time is brain — every minute counts." },
        { keywords: ['arrhythmia', 'atrial fibrillation', 'afib'], response: "Arrhythmias are irregular heart rhythms. Atrial fibrillation (AFib) is the most common and can increase stroke risk. Treatment includes blood thinners, beta-blockers, or catheter ablation. See a cardiologist for evaluation." },

        // ── Respiratory ──
        { keywords: ['asthma', 'wheez', 'inhaler'], response: "Asthma involves airway inflammation. Avoid triggers (dust, smoke, pollen), use a rescue inhaler (albuterol) for acute attacks, and a controller inhaler (corticosteroids) daily. Severe attacks need emergency care." },
        { keywords: ['pneumonia', 'lung infection'], response: "Pneumonia is a lung infection causing cough, fever, and difficulty breathing. It can be bacterial, viral, or fungal. Treatment depends on the cause — antibiotics for bacterial, antivirals for viral. Chest X-ray confirms diagnosis." },
        { keywords: ['tuberculosis', 'tb'], response: "Tuberculosis (TB) is a bacterial infection primarily affecting the lungs. Symptoms include persistent cough, night sweats, and weight loss. TB requires a 6-9 month course of antibiotics. A Mantoux test or chest X-ray aids diagnosis." },
        { keywords: ['copd', 'emphysema', 'bronchitis'], response: "COPD includes emphysema and chronic bronchitis, often caused by smoking. Treatment involves bronchodilators, inhaled steroids, pulmonary rehab, and oxygen therapy. Quitting smoking is the single most important step." },

        // ── Endocrine / Metabolic ──
        { keywords: ['diabet', 'sugar', 'glucose', 'insulin', 'hba1c'], response: "For diabetes management: monitor blood glucose regularly, follow a balanced diet (low glycemic index), exercise daily, and take medications as prescribed (metformin, insulin). Target HbA1c below 7%. See an endocrinologist." },
        { keywords: ['thyroid', 'hyperthyroid', 'hypothyroid', 'tsh'], response: "Thyroid disorders affect metabolism. Hypothyroidism (low thyroid) causes fatigue and weight gain — treated with levothyroxine. Hyperthyroidism (overactive) causes weight loss and anxiety — treated with anti-thyroid drugs or radioiodine." },
        { keywords: ['obesity', 'overweight', 'bmi', 'weight loss'], response: "Obesity increases risk for diabetes, heart disease, and joint problems. A BMI over 30 is classified as obese. Treatment involves dietary changes, regular exercise (150 min/week), behavioral therapy, and in some cases, bariatric surgery." },
        { keywords: ['pcod', 'pcos', 'polycystic'], response: "PCOS (Polycystic Ovary Syndrome) involves hormonal imbalance causing irregular periods, acne, and weight gain. Treatment includes lifestyle changes, oral contraceptives, metformin, and anti-androgen medications. Consult a gynecologist." },

        // ── Gastrointestinal ──
        { keywords: ['liver', 'hepatic', 'jaundice', 'hepatitis'], response: "Liver health: limit alcohol, avoid toxins, maintain a healthy weight. Hepatitis (A, B, C) can cause jaundice (yellowing skin/eyes). Hepatitis B & C require antiviral treatment. Get vaccinated for Hepatitis A & B." },
        { keywords: ['stomach', 'gastric', 'ulcer', 'acid reflux', 'gerd'], response: "Acid reflux (GERD) causes heartburn and chest discomfort. Avoid spicy/fatty foods, eat smaller meals, don't lie down after eating. PPIs (omeprazole) or H2 blockers (ranitidine) reduce acid. See a gastroenterologist if chronic." },
        { keywords: ['diarrhea', 'vomit', 'nausea', 'food poison'], response: "Diarrhea and vomiting are often caused by food poisoning or viral gastroenteritis. Stay hydrated with ORS (oral rehydration salts), eat bland foods (BRAT diet), and rest. See a doctor if symptoms last more than 48 hours or you see blood." },
        { keywords: ['constipat', 'bowel'], response: "Constipation can be relieved with high-fiber foods (fruits, vegetables, whole grains), adequate water intake (8 glasses/day), and regular exercise. Laxatives should be used sparingly. Chronic constipation needs medical evaluation." },
        { keywords: ['appendix', 'appendicitis'], response: "Appendicitis causes severe pain in the lower right abdomen, nausea, and fever. This is a surgical emergency — an appendectomy is typically required. Go to the ER immediately if you suspect appendicitis." },

        // ── Neurological ──
        { keywords: ['migraine', 'headache'], response: "Migraines can cause intense throbbing pain, nausea, and light sensitivity. Triggers include stress, certain foods, and hormonal changes. Treatment includes triptans, NSAIDs, and preventive medications like topiramate or beta-blockers." },
        { keywords: ['epilepsy', 'seizure', 'convulsion'], response: "Epilepsy involves recurrent seizures caused by abnormal brain activity. Anti-epileptic drugs (AEDs) like valproate or levetiracetam are the primary treatment. During a seizure, keep the person safe, turn them on their side, and do NOT put anything in their mouth." },
        { keywords: ['alzheimer', 'dementia', 'memory loss'], response: "Alzheimer's disease is a progressive neurodegenerative condition. Symptoms include memory loss, confusion, and personality changes. While there's no cure, medications like donepezil can slow progression. Early diagnosis is important." },
        { keywords: ['parkinson', 'tremor'], response: "Parkinson's disease causes tremors, stiffness, and slow movement due to dopamine deficiency. Treatment includes levodopa/carbidopa, dopamine agonists, and physical therapy. A neurologist should manage the care plan." },

        // ── Renal / Urinary ──
        { keywords: ['kidney', 'renal', 'dialysis'], response: "Kidney health requires staying hydrated, managing blood pressure, and limiting NSAIDs. Chronic kidney disease (CKD) may require dialysis or transplant in advanced stages. Regular creatinine and GFR blood tests monitor kidney function." },
        { keywords: ['uti', 'urinary', 'urine infection', 'bladder'], response: "Urinary tract infections (UTIs) cause burning during urination, frequent urge, and cloudy urine. Treatment involves antibiotics (nitrofurantoin, ciprofloxacin). Drink plenty of water and practice good hygiene to prevent recurrence." },
        { keywords: ['kidney stone', 'stone'], response: "Kidney stones cause severe flank pain, nausea, and blood in urine. Small stones may pass with increased fluid intake and pain management. Larger stones may require lithotripsy (shock wave therapy) or surgical removal." },

        // ── Infectious Diseases ──
        { keywords: ['covid', 'coronavirus', 'sars'], response: "COVID-19 symptoms include fever, cough, fatigue, and loss of taste/smell. Isolate, stay hydrated, monitor oxygen levels, and seek medical care if SpO2 drops below 94%. Vaccination remains the best preventive measure." },
        { keywords: ['flu', 'influenza'], response: "Influenza causes fever, body aches, cough, and fatigue. Rest, hydration, and antivirals (oseltamivir/Tamiflu) within 48 hours of symptom onset can reduce severity. Annual flu vaccination is recommended." },
        { keywords: ['malaria'], response: "Malaria is caused by Plasmodium parasites transmitted by mosquitoes. Symptoms include cyclic high fever, chills, and sweating. Treatment includes antimalarials like chloroquine or artemisinin-based therapies. Use mosquito nets and repellents for prevention." },
        { keywords: ['dengue'], response: "Dengue fever is a mosquito-borne viral infection causing high fever, severe headache, joint pain, and rash. There is no specific antiviral — treatment is supportive with fluids and pain management (avoid aspirin). Monitor platelet count closely." },
        { keywords: ['typhoid'], response: "Typhoid fever is caused by Salmonella typhi, spread through contaminated food/water. Symptoms include sustained fever, weakness, and abdominal pain. Treatment involves antibiotics (azithromycin, ciprofloxacin). Vaccination is available for travelers." },

        // ── Musculoskeletal ──
        { keywords: ['arthritis', 'joint pain', 'rheumat'], response: "Arthritis causes joint inflammation, pain, and stiffness. Osteoarthritis is degenerative, while rheumatoid arthritis is autoimmune. Treatment includes NSAIDs, DMARDs, physical therapy, and in severe cases, joint replacement surgery." },
        { keywords: ['osteoporosis', 'bone density', 'fracture'], response: "Osteoporosis weakens bones, making them prone to fractures. Risk factors include aging, menopause, and low calcium intake. Treatment includes calcium/vitamin D supplements, bisphosphonates, and weight-bearing exercises." },
        { keywords: ['back pain', 'spine', 'disc', 'sciatica'], response: "Back pain is often caused by muscle strain, herniated discs, or poor posture. Treatment includes rest, physical therapy, NSAIDs, and ergonomic adjustments. Sciatica (nerve pain down the leg) may require steroid injections or surgery in severe cases." },

        // ── Dermatology ──
        { keywords: ['allergy', 'allergies', 'rash', 'itch', 'hives'], response: "Allergies cause symptoms like rash, itching, sneezing, and swelling. Antihistamines (cetirizine, loratadine) provide relief. For severe reactions (anaphylaxis), use an EpiPen and call emergency services. Identify and avoid triggers." },
        { keywords: ['acne', 'pimple'], response: "Acne is caused by clogged pores, bacteria, and hormonal changes. Treatment includes benzoyl peroxide, retinoids, salicylic acid, and antibiotics for severe cases. Avoid picking at pimples and maintain a consistent skincare routine." },
        { keywords: ['eczema', 'dermatitis', 'psoriasis'], response: "Eczema and psoriasis are chronic skin conditions causing red, inflamed, scaly patches. Moisturize frequently, avoid harsh soaps, use topical corticosteroids, and consider immunosuppressants for severe flares. A dermatologist can tailor treatment." },
        { keywords: ['fungal', 'ringworm', 'candida'], response: "Fungal infections like ringworm and candidiasis cause itchy, red, circular patches or white patches. Topical antifungals (clotrimazole, miconazole) are effective. Keep affected areas clean and dry. Oral antifungals may be needed for severe cases." },

        // ── Mental Health ──
        { keywords: ['depression', 'sad', 'hopeless'], response: "Depression is a serious but treatable condition. Symptoms include persistent sadness, loss of interest, fatigue, and sleep changes. Treatment involves therapy (CBT), medications (SSRIs like fluoxetine), exercise, and social support. Please reach out to a mental health professional." },
        { keywords: ['anxiety', 'panic', 'stress', 'nervous'], response: "Anxiety disorders cause excessive worry, restlessness, and panic attacks. Management includes cognitive behavioral therapy (CBT), relaxation techniques, regular exercise, and medications (SSRIs or benzodiazepines for acute episodes). You are not alone." },
        { keywords: ['insomnia', 'sleep', 'cant sleep'], response: "Insomnia can result from stress, poor sleep habits, or medical conditions. Practice sleep hygiene: consistent bedtime, dark room, no screens 1 hour before bed, avoid caffeine after noon. Melatonin or prescribed sleep aids may help." },

        // ── Eye / ENT ──
        { keywords: ['eye', 'vision', 'glaucoma', 'cataract'], response: "Regular eye exams are crucial. Glaucoma (high eye pressure) can cause irreversible vision loss — treated with eye drops or surgery. Cataracts (cloudy lens) are treated with surgery. Protect your eyes from UV light and screen strain." },
        { keywords: ['ear', 'hearing', 'tinnitus'], response: "Ear problems include infections, tinnitus (ringing), and hearing loss. Ear infections may need antibiotics. Tinnitus management includes sound therapy and stress reduction. Sudden hearing loss requires urgent ENT evaluation." },
        { keywords: ['throat', 'tonsil', 'sore throat'], response: "Sore throats are often viral (rest, warm fluids, lozenges) but can be bacterial (strep throat) requiring antibiotics. Recurrent tonsillitis may need a tonsillectomy. See a doctor if you have difficulty swallowing or high fever." },

        // ── Women's Health ──
        { keywords: ['pregnan', 'prenatal', 'antenatal'], response: "During pregnancy, take prenatal vitamins (folic acid, iron), attend regular check-ups, maintain balanced nutrition, stay moderately active, and avoid alcohol/smoking. Report any unusual symptoms like bleeding or severe headaches immediately." },
        { keywords: ['menstrual', 'period', 'cramp'], response: "Menstrual cramps can be relieved with NSAIDs (ibuprofen), heat packs, and exercise. Irregular or very heavy periods should be evaluated by a gynecologist. Hormonal contraceptives can help regulate cycles." },

        // ── Pediatrics ──
        { keywords: ['vaccin', 'immuniz'], response: "Vaccinations are essential for preventing diseases like measles, polio, hepatitis, and more. Follow the recommended immunization schedule. Common side effects include mild fever and soreness at the injection site, which are normal." },
        { keywords: ['child', 'infant', 'baby', 'pediatric'], response: "Pediatric health involves regular well-child visits, monitoring growth milestones, ensuring proper nutrition and vaccinations, and addressing behavioral/developmental concerns early. Consult a pediatrician for any worries." },

        // ── Nutrition & Lifestyle ──
        { keywords: ['vitamin', 'nutrition', 'diet', 'supplement'], response: "A balanced diet rich in fruits, vegetables, lean proteins, and whole grains provides most nutrients. Common deficiencies include Vitamin D, B12, and iron. Supplements should be taken under medical guidance. Stay hydrated with 2-3 liters of water daily." },
        { keywords: ['smoking', 'tobacco', 'nicotine'], response: "Smoking damages nearly every organ. It causes lung cancer, COPD, heart disease, and stroke. Quitting is the best thing you can do for your health. Options include nicotine replacement therapy, varenicline, and behavioral counseling." },
        { keywords: ['alcohol', 'drinking', 'liver damage'], response: "Excessive alcohol consumption can lead to liver cirrhosis, pancreatitis, and heart problems. Safe limits are up to 1 drink/day for women and 2 for men. If you struggle with alcohol dependency, seek help from a counselor or support group." },

        // ── General / Catch-all ──
        { keywords: ['fatigue', 'tired', 'weakness', 'exhaustion'], response: "Chronic fatigue can be caused by anemia, thyroid disorders, diabetes, depression, or sleep issues. Get blood tests (CBC, thyroid panel, blood sugar) to identify the cause. Ensure adequate sleep, nutrition, and regular exercise." },
        { keywords: ['pain', 'ache', 'sore', 'hurt'], response: "Pain management depends on the cause. For mild-moderate pain, try NSAIDs (ibuprofen) or acetaminophen. For chronic pain, consult a pain specialist. Physical therapy, heat/cold therapy, and relaxation techniques can also help." },
        { keywords: ['infection', 'bacteria', 'antibiotic'], response: "Bacterial infections are treated with antibiotics. Always complete the full prescribed course, even if you feel better. Never self-medicate with antibiotics — this contributes to antibiotic resistance, a major global health threat." },
        { keywords: ['anemia', 'iron', 'hemoglobin', 'hb'], response: "Anemia means low hemoglobin/red blood cells, causing fatigue, dizziness, and pale skin. Common causes include iron deficiency, vitamin B12 deficiency, and chronic disease. Treatment involves supplements or addressing the underlying cause." },
        { keywords: ['blood test', 'lab', 'cbc', 'report'], response: "Common blood tests include CBC (checks RBC, WBC, platelets), lipid panel (cholesterol), HbA1c (diabetes), liver/kidney function tests, and thyroid panel. Your doctor interprets results based on reference ranges and your clinical history." },
        { keywords: ['surgery', 'operation', 'procedure'], response: "Surgery may be required for conditions that cannot be managed medically. Pre-op steps include fasting, blood tests, and anesthesia evaluation. Post-op care involves wound management, pain control, and following activity restrictions." },
        { keywords: ['emergency', 'urgent', 'ambulance', '911'], response: "Medical emergencies include chest pain, difficulty breathing, severe bleeding, stroke symptoms, loss of consciousness, and severe allergic reactions. Call emergency services (911) immediately. Do not delay — every second matters." },
        { keywords: ['medicine', 'drug', 'tablet', 'dosage', 'side effect'], response: "Always take medications as prescribed. Read labels for dosage and side effects. Never share prescriptions. Store medicines properly, away from moisture and heat. Report any adverse reactions to your doctor promptly." },
        { keywords: ['measure', 'what should i do', 'help', 'recommend', 'suggest', 'advice'], response: "Based on your clinical context, I recommend discussing these findings with your primary care physician to determine the most appropriate diagnostic tests, treatments, and follow-up steps for your health." },
        { keywords: ['thank', 'thanks'], response: "You're welcome! I'm here to help with any medical questions. Remember, I provide general guidance — for personalized medical advice, always consult a licensed healthcare professional. Stay healthy! 🩺" },
        { keywords: ['hi', 'hello', 'hey'], response: "Hello! 👋 I'm your MedNLP AI Assistant. You can ask me about any medical condition, symptom, medication, or test result. How can I help you today?" },
      ];

      const lowerInput = userInput.toLowerCase();
      let aiResponse = "I appreciate your question. While I don't have a specific response for that topic yet, I recommend consulting with your healthcare provider for personalized medical advice. You can also try rephrasing your question with specific symptoms or conditions!";

      // Search the knowledge base for a matching keyword
      for (const item of knowledgeBase) {
        if (item.keywords.some(kw => lowerInput.includes(kw))) {
          aiResponse = item.response;
          break;
        }
      }

      setMessages(prev => [...prev, { 
        text: aiResponse, 
        sender: 'ai' 
      }]);
    }, 1500);
  };

  const token = localStorage.getItem('token');
  if (!token) return null; // Only show when logged in

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="chatbot-window"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', bounce: 0.3 }}
          >
            <div className="chat-header">
              <div className="chat-avatar">
                <Bot size={24} color="white" />
              </div>
              <div className="chat-title">
                <h4>MedNLP Assistant</h4>
                <p>Online</p>
              </div>
            </div>

            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  {msg.sender === 'ai' && <Bot size={16} style={{ marginTop: '8px', opacity: 0.7 }} />}
                  <div style={{ flex: 1 }}>{msg.text}</div>
                </div>
              ))}
              
              {isTyping && (
                <div className="message ai">
                  <div className="typing-indicator" style={{ padding: 0, background: 'transparent' }}>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
              <div className="chat-input-wrapper">
                <input 
                  type="text" 
                  placeholder="Ask a medical question..." 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSend()}
                />
                <button className="send-btn" onClick={handleSend}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
