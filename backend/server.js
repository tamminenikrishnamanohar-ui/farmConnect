
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { z } from "zod";
import { randomUUID } from "node:crypto";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    ...(process.env.FRONTEND_URL || "").split(",").map(url => url.trim()).filter(Boolean)
];

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json({ limit: "100kb" }));

// Login validation
const loginSchema = z.object({
    name: z.string().trim().min(2).max(60),
    phone: z.string().regex(/^[6-9]\d{9}$/),
    role: z.enum(["farmer", "buyer"])
});

// Farming assistant validation
const assistantSchema = z.object({
    question: z.string().trim().min(3).max(1000),
    language: z.enum(["en", "te", "hi", "kn", "ta"])
});

// Demo users and sessions
const users = new Map();
const sessions = new Map();

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        service: "FarmConnect Backend",
        message: "FarmConnect API is running successfully."
    });
});

// Demo login API
app.post("/api/auth/demo", (req, res) => {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid name, Indian mobile number and account type."
        });
    }

    const { name, phone, role } = result.data;
    const userId = randomUUID();
    const token = randomUUID();

    const user = {
        id: userId,
        name,
        phone,
        role
    };

    users.set(userId, user);
    sessions.set(token, userId);

    res.status(201).json({
        success: true,
        message: "Demo login successful.",
        token,
        user
    });
});

// Rule-based farming assistant
function getAssistantResponse(question, language) {
    const text = question.toLowerCase();

    let topic = "general";

    if (/yellow|yellowing|leaves|leaf|పసుపు|ಆಕಳು|पीले|மஞ்சள்/.test(text)) {
        topic = "leaves";
    } else if (/pest|insect|bug|worm|పురుగు|ಕೀಟ|कीट|பூச்சி/.test(text)) {
        topic = "pests";
    } else if (/water|watering|irrigation|నీరు|ನೀರು|पानी|தண்ணீர்/.test(text)) {
        topic = "water";
    } else if (/fertilizer|fertiliser|manure|compost|ఎరువు|ಗೊಬ್ಬರ|खाद|உரம்/.test(text)) {
        topic = "fertilizer";
    }

    const responses = {
        en: {
            leaves: "Yellow leaves can be caused by overwatering, underwatering, nutrient deficiencies or pests. Check the soil moisture and inspect the leaves. Which crop is affected, and how long have the leaves been yellow?",
            pests: "First identify the insect and check how much of the crop is affected. Inspect both sides of the leaves and look for damage. Avoid applying pesticides without correctly identifying the pest. A local agricultural officer or KVK can help recommend safe treatment.",
            water: "Water requirements depend on the crop, soil and weather. Check soil moisture before watering. Avoid waterlogging, as it can damage roots. Which crop are you growing?",
            fertilizer: "Fertilizer requirements depend on the crop, soil and growth stage. A soil test is the best way to identify nutrient requirements. Avoid applying fertilizer without knowing the correct requirement.",
            general: "I can help with basic crop care, watering, pests and fertilizer questions. Please tell me the crop name, your location and the problem you are experiencing."
        },
        te: {
            leaves: "ఆకులు పసుపు రంగులోకి మారడానికి అధిక నీరు, తక్కువ నీరు, పోషకాల లోపం లేదా పురుగులు కారణం కావచ్చు. నేలలో తేమను పరిశీలించండి. ఏ పంటకు ఈ సమస్య వచ్చింది?",
            pests: "ముందుగా పురుగును గుర్తించండి. ఆకుల రెండు వైపులా పరిశీలించండి. పురుగును సరిగ్గా గుర్తించకుండా పురుగుమందులు వాడకండి. సరైన సలహా కోసం స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.",
            water: "నీటి అవసరం పంట, నేల మరియు వాతావరణంపై ఆధారపడి ఉంటుంది. నీరు పెట్టే ముందు నేలలో తేమను పరిశీలించండి. మీరు ఏ పంట పండిస్తున్నారు?",
            fertilizer: "ఎరువుల అవసరం పంట మరియు నేలపై ఆధారపడి ఉంటుంది. నేల పరీక్ష చేయించుకోవడం మంచిది. అవసరం తెలియకుండా ఎరువులు వేయకండి.",
            general: "పంట సంరక్షణ, నీటి నిర్వహణ, పురుగులు మరియు ఎరువుల గురించి నేను ప్రాథమిక సలహా ఇవ్వగలను. మీ పంట పేరు మరియు సమస్యను వివరించండి."
        },
        hi: {
            leaves: "पत्तियों का पीला होना अधिक पानी, कम पानी, पोषक तत्वों की कमी या कीटों के कारण हो सकता है। मिट्टी की नमी जांचें। किस फसल में यह समस्या है?",
            pests: "सबसे पहले कीट की पहचान करें और पत्तियों के दोनों तरफ जांचें। कीट की सही पहचान किए बिना कीटनाशक का उपयोग न करें। सुरक्षित सलाह के लिए स्थानीय कृषि अधिकारी से संपर्क करें।",
            water: "पानी की जरूरत फसल, मिट्टी और मौसम पर निर्भर करती है। पानी देने से पहले मिट्टी की नमी जांचें। आप कौन सी फसल उगा रहे हैं?",
            fertilizer: "खाद की जरूरत फसल और मिट्टी पर निर्भर करती है। मिट्टी की जांच करवाना बेहतर है। जरूरत जाने बिना खाद का उपयोग न करें।",
            general: "मैं फसल की देखभाल, सिंचाई, कीट और खाद के बारे में सामान्य सलाह दे सकता हूं। कृपया अपनी फसल का नाम और समस्या बताएं।"
        },
        kn: {
            leaves: "ಎಲೆಗಳು ಹಳದಿಯಾಗಲು ಹೆಚ್ಚು ನೀರು, ಕಡಿಮೆ ನೀರು, ಪೋಷಕಾಂಶಗಳ ಕೊರತೆ ಅಥವಾ ಕೀಟಗಳು ಕಾರಣವಾಗಿರಬಹುದು. ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ. ಯಾವ ಬೆಳೆಗೆ ಈ ಸಮಸ್ಯೆ ಬಂದಿದೆ?",
            pests: "ಮೊದಲು ಕೀಟವನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಎಲೆಗಳ ಎರಡೂ ಬದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಕೀಟವನ್ನು ಸರಿಯಾಗಿ ಗುರುತಿಸದೆ ಕೀಟನಾಶಕ ಬಳಸಬೇಡಿ. ಸುರಕ್ಷಿತ ಸಲಹೆಗಾಗಿ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
            water: "ನೀರಿನ ಅಗತ್ಯವು ಬೆಳೆ, ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ನೀರು ಹಾಕುವ ಮೊದಲು ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ. ನೀವು ಯಾವ ಬೆಳೆ ಬೆಳೆಯುತ್ತಿದ್ದೀರಿ?",
            fertilizer: "ಗೊಬ್ಬರದ ಅಗತ್ಯವು ಬೆಳೆ ಮತ್ತು ಮಣ್ಣನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾಡಿಸುವುದು ಉತ್ತಮ. ಅಗತ್ಯ ತಿಳಿಯದೆ ಗೊಬ್ಬರ ಹಾಕಬೇಡಿ.",
            general: "ಬೆಳೆ ಆರೈಕೆ, ನೀರಾವರಿ, ಕೀಟಗಳು ಮತ್ತು ಗೊಬ್ಬರದ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಸಲಹೆ ನೀಡಬಹುದು. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬೆಳೆ ಮತ್ತು ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ."
        },
        ta: {
            leaves: "இலைகள் மஞ்சளாக மாறுவதற்கு அதிக நீர், குறைந்த நீர், ஊட்டச்சத்து குறைபாடு அல்லது பூச்சிகள் காரணமாக இருக்கலாம். மண்ணின் ஈரப்பதத்தைச் சரிபார்க்கவும். எந்தப் பயிரில் இந்தப் பிரச்சினை உள்ளது?",
            pests: "முதலில் பூச்சியை அடையாளம் காணவும். இலைகளின் இருபுறங்களையும் பரிசோதிக்கவும். பூச்சியைச் சரியாக அடையாளம் காணாமல் பூச்சிக்கொல்லிகளைப் பயன்படுத்த வேண்டாம். பாதுகாப்பான ஆலோசனைக்கு உள்ளூர் வேளாண் அதிகாரியை அணுகவும்.",
            water: "நீரின் தேவை பயிர், மண் மற்றும் வானிலையைப் பொறுத்தது. நீர் பாய்ச்சுவதற்கு முன் மண்ணின் ஈரப்பதத்தைச் சரிபார்க்கவும். நீங்கள் எந்தப் பயிர் பயிரிடுகிறீர்கள்?",
            fertilizer: "உரத்தின் தேவை பயிர் மற்றும் மண்ணைப் பொறுத்தது. மண் பரிசோதனை செய்வது சிறந்தது. தேவையை அறியாமல் உரமிட வேண்டாம்.",
            general: "பயிர் பராமரிப்பு, நீர்ப்பாசனம், பூச்சிகள் மற்றும் உரங்கள் பற்றி பொதுவான ஆலோசனை வழங்க முடியும். உங்கள் பயிரின் பெயரையும் பிரச்சினையையும் தெரிவிக்கவும்."
        }
    };

    return responses[language][topic];
}

// Farming assistant API
app.post("/api/assistant/ask", (req, res) => {
    const result = assistantSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid question and select a supported language."
        });
    }

    const { question, language } = result.data;
    const answer = getAssistantResponse(question, language);

    res.json({
        success: true,
        answer,
        mode: "demo"
    });
});

// Handle unknown API routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`FarmConnect backend running on port ${PORT}`);
});