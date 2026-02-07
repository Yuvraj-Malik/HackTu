import { GoogleGenerativeAI } from "@google/generative-ai";

// 🔴 CRITICAL: MAKE SURE THIS IS YOUR REAL KEY (Starts with AIza...)
const API_KEY = "AIzaSyC9qOpAabSDhqfyS1xnDI6erT3A2nkVeQQ";

const genAI = new GoogleGenerativeAI(API_KEY);

async function checkModels() {
    const modelsToTest = [
        "gemini-2.0-flash-exp",   // The one you asked for
        "gemini-1.5-flash",       // The standard one
        "gemini-1.5-flash-001",   // The stable version
        "gemini-pro"              // The old reliable
    ];

    console.log(`🔍 Testing with Key: ${API_KEY.substring(0, 10)}...`);

    for (const modelName of modelsToTest) {
        process.stdout.write(`Testing ${modelName}... `);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello");
            await result.response;
            console.log("✅ WORKING!");

            // If we find a working one, stop there and tell the user
            console.log(`\n🎉 SUCCESS! Update your src/utils/gemini.js to use: "${modelName}"`);
            return;

        }
        catch (error) {
            console.log("❌ FAILED");
            console.log("👇 ERROR DETAILS (READ THIS):");
            console.log(error.message); // <--- This is the important part
            console.log("-----------------------------------");
        }
    }
    console.log("\n❌ ALL FAILED. Please generate a NEW API Key at aistudio.google.com");
}

checkModels();