// ==========================================
// 🚜 KISAN MITRA AI ENGINE (Hackathon Edition)
// ==========================================

// Load Key from .env
const GROQ_KEY = import.meta.env.VITE_GROQ_KEY || "";

// ==========================================
// 🧠 1. REAL AI AGENT (Groq / Llama 3)
// ==========================================
async function callGroqAPI(question, profile) {
    // Safety Check: If no key is found, throw error to trigger backup mode
    if (!GROQ_KEY.startsWith("gsk_")) {
        throw new Error("Missing or Invalid Groq Key (Check .env)");
    }

    // Safety Check: Ensure input is a string
    const safeQuestion = String(question || "").trim();
    if (!safeQuestion) throw new Error("Question is empty");

    // --- 🟢 NEW: Prepare Context Data ---
    const cropList = profile.crops && profile.crops.length > 0
        ? profile.crops.join(", ")
        : "Unknown Crops";

    // --- 🟢 NEW: Intelligent System Prompt ---
    const systemPrompt = `
    You are 'Kisan Mitra', an expert agricultural scientist for Punjab, India.
    
    CURRENT USER PROFILE (Context):
    - Name: ${profile.name || "Farmer"}
    - Location: ${profile.district || "Punjab"}
    - Land Size: ${profile.landSize || "Unknown"} Acres
    - Growing Crops: ${cropList} 
    
    INSTRUCTIONS:
    - If the user asks "what crops am I growing?", list the crops from the profile above.
    - Give advice SPECIFIC to the crops listed above (${cropList}).
    - Keep answers short, practical, and encouraging (under 50 words).
    - Adapt to the user's language (Hinglish/Punjabi/English).
    - If asked about prices, estimate based on current Punjab trends (Wheat ~₹2275).
  `;

    // 2. The API Request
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
            // ✅ UPDATED MODEL
            model: "llama-3.3-70b-versatile",
            temperature: 0.6,
            max_tokens: 150
        })
    });

    // 3. Error Handling
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("❌ GROQ API ERROR:", errorData);
        throw new Error(`Groq API Error ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// ==========================================
// 🛡️ 2. SAFETY NET (Simulation / Mock Mode)
// ==========================================
// This runs ONLY if the Real AI fails (Internet down / Key limit).
const getSimulationResponse = (question, profile) => {
    const q = question.toLowerCase();
    const district = profile.district || "Punjab";
    const name = profile.name || "Kisan";
    const crops = profile.crops && profile.crops.length > 0 ? profile.crops.join(", ") : "your crops";

    // --- Greetings ---
    if (q.match(/(hi|hello|namaste|ss|sat sri akal|kiddan|kida)/)) {
        return `Sat Sri Akal ${name}! I see you are growing ${crops} in ${district}. How can I help?`;
    }

    // --- Identity Check (Simulation) ---
    if (q.includes("crops") || q.includes("sowing")) {
        return `According to your profile, you are currently growing: ${crops}.`;
    }

    // --- Irrigation (Paani) ---
    if (q.match(/(water|irrigation|pani|paani|meeh|barish)/)) {
        return `For ${district}, moisture is adequate. Wait 3 days before irrigating your ${crops} to save water.`;
    }

    // --- Weather (Mausam) ---
    if (q.match(/(weather|rain|mausam|dhup)/)) {
        return `Weather Alert for ${district}: Clear skies (Dhup) for next 48 hours. Good time for spraying.`;
    }

    // --- Default Fallback ---
    return `I can help with Irrigation (Paani), Mandi Rates, or Weather for your ${crops} in ${district}. Please ask specifically.`;
};

// ==========================================
// 🚀 3. MAIN CONTROLLER (The Switchboard)
// ==========================================
export const getGeminiResponse = async (userQuestion, userProfile) => {
    try {
        // Attempt 1: Real AI
        return await callGroqAPI(userQuestion, userProfile);
    } catch (error) {
        console.warn("⚠️ AI Failed. Switching to Safe Mode.", error.message);

        // Attempt 2: Safety Net (Simulated Delay for realism)
        await new Promise(r => setTimeout(r, 800));
        return getSimulationResponse(userQuestion, userProfile);
    }
};