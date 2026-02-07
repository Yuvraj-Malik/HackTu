// ==========================================
// 🚜 KISAN MITRA AI ENGINE
// ==========================================

const GROQ_KEY = import.meta.env.VITE_GROQ_KEY || "";

// ==========================================
// 🧠 1. REAL AI AGENT (Groq / Llama 3)
// ==========================================
async function callGroqAPI(question, profile) {
    // Safety Check
    if (!GROQ_KEY.startsWith("gsk_")) {
        throw new Error("Missing or Invalid Groq Key (Check .env)");
    }

    const safeQuestion = String(question || "").trim();
    if (!safeQuestion) throw new Error("Question is empty");

    // --- Prepare Context ---
    const cropList = profile.crops && profile.crops.length > 0
        ? profile.crops.join(", ")
        : "Unknown Crops";

    const location = profile.location || "Punjab";
    const soil = profile.soil || "General";

    // --- 🟢 STRICT LANGUAGE INSTRUCTION ---
    const systemPrompt = `
    You are 'Kisan Mitra', an agricultural expert.
    
    USER PROFILE:
    - Location: ${location}
    - Soil: ${soil}
    - Crops: ${cropList}
    
    ⚠️ CRITICAL RULES:
    1. **LANGUAGE MIRRORING:** YOU MUST REPLY IN THE EXACT SAME LANGUAGE AS THE USER'S QUESTION.
       - If User asks in ENGLISH -> Reply in ENGLISH (even if they are in Punjab).
       - If User asks in PUNJABI -> Reply in PUNJABI.
       - If User asks in HINDI -> Reply in HINDI.
       - DO NOT assume language based on location.
    
    2. **Be Helpful:** - If they ask about their crops (${cropList}), give specific advice.
       - If they ask about OTHER crops, ANSWER THEM. Do not restrict them.
    
    3. **Tone:** Professional, short, and practical.
  `;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${GROQ_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: safeQuestion }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5, // Lower temperature for stricter instruction following
            max_tokens: 250
        })
    });

    if (!response.ok) {
        throw new Error(`Groq API Error ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// ==========================================
// 🛡️ 2. SAFETY NET (Simulation Mode)
// ==========================================
const getSimulationResponse = (question, profile) => {
    const q = question.toLowerCase();

    // Simple Mock Logic
    if (q.includes("rice") || q.includes("paddy")) return "For Rice: Maintain water level. Watch out for Blast disease.";
    if (q.includes("wheat")) return "For Wheat: Irrigate at CRI stage (21 days). Use Zinc if leaves yellow.";

    return `I am here to help with ${profile.crops.join(", ")} or any other crop. Please ask your question.`;
};

// ==========================================
// 🚀 3. MAIN CONTROLLER
// ==========================================
export const getGeminiResponse = async (userQuestion, userProfile) => {
    try {
        return await callGroqAPI(userQuestion, userProfile);
    } catch (error) {
        console.warn("⚠️ AI Failed. Switching to Safe Mode.", error.message);
        return getSimulationResponse(userQuestion, userProfile);
    }
};