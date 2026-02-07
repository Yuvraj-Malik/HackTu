// ==========================================
// 🚜 KISAN MITRA AI ENGINE (Hackathon Edition)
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

    // --- 🟢 NEW: Relaxed & Smart System Prompt ---
    const systemPrompt = `
    You are 'Kisan Mitra', a friendly agricultural expert for Punjab, India.
    
    USER CONTEXT (For reference only):
    - Location: ${location}
    - Soil: ${soil}
    - Currently Growing: ${cropList}
    
    STRICT INSTRUCTIONS:
    1. **Language Adaptability:** DETECT the language of the user's last message (English, Hindi, Punjabi, Hinglish) and REPLY IN THE SAME LANGUAGE.
    2. **Be Helpful, Not Restrictive:** - If the user asks about their own crops (${cropList}), give specific advice based on their soil/location.
       - If the user asks about OTHER crops (e.g., Rice, Coffee), **ANSWER THEM FULLY**. Do not say "You are not growing this". Just provide the information they asked for.
    3. **Tone:** Humble, respectful, and practical (like a fellow farmer).
    4. **Length:** Keep answers concise (under 60 words) unless asked for details.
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
            temperature: 0.6,
            max_tokens: 200 // Increased slightly for better answers
        })
    });

    if (!response.ok) {
        throw new Error(`Groq API Error ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// ==========================================
// 🛡️ 2. SAFETY NET (Simulation / Mock Mode)
// ==========================================
const getSimulationResponse = (question, profile) => {
    const q = question.toLowerCase();

    // 🟢 FIX: Language Switching Mock Logic
    if (q.includes("speak in english") || q.includes("change language")) {
        return "Sure! I will speak in English now. How can I help you?";
    }

    // If user asks about a specific crop (even if not in profile)
    if (q.includes("rice") || q.includes("paddy") || q.includes("chawal")) {
        return "For Rice/Paddy: Common diseases include Blast and Sheath Blight. Ensure water levels are maintained but drain field if fungus appears.";
    }

    // Default greetings
    if (q.match(/(hi|hello|namaste|ss|sat sri akal)/)) {
        return `Sat Sri Akal! I see you are in ${profile.location || 'Punjab'}. Ask me anything about farming!`;
    }

    return `I can help with Weather, Mandi Prices, or crop advice. What do you need to know?`;
};

// ==========================================
// 🚀 3. MAIN CONTROLLER
// ==========================================
export const getGeminiResponse = async (userQuestion, userProfile) => {
    try {
        return await callGroqAPI(userQuestion, userProfile);
    } catch (error) {
        console.warn("⚠️ AI Failed. Switching to Safe Mode.", error.message);
        await new Promise(r => setTimeout(r, 800));
        return getSimulationResponse(userQuestion, userProfile);
    }
};