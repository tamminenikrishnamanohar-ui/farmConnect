const API_BASE = "http://127.0.0.1:3000";

const translations = {
    en: {
        welcome: "🌾 Your farming companion",
        heading: "Growing Together,",
        headingHighlight: "Growing Better.",
        description: "Get farming guidance, discover agricultural services, and connect directly with buyers — all in your language.",
        explore: "Explore Services →",
        voice: "🎙️ Talk to FarmConnect",
        services: "How can we help you today?",
        subtitle: "Choose a service to get started.",
        login: "Login",
        voiceStart: "🎙️ Start Speaking"
    },
    te: {
        welcome: "🌾 మీ వ్యవసాయ సహచరుడు",
        heading: "కలిసి ఎదుగుదాం,",
        headingHighlight: "మెరుగ్గా సాగుదాం.",
        description: "మీ భాషలో వ్యవసాయ సలహాలు పొందండి, సేవలను తెలుసుకోండి మరియు కొనుగోలుదారులతో నేరుగా కలవండి.",
        explore: "సేవలను చూడండి →",
        voice: "🎙️ FarmConnectతో మాట్లాడండి",
        services: "ఈరోజు మేము మీకు ఎలా సహాయపడగలం?",
        subtitle: "ప్రారంభించడానికి ఒక సేవను ఎంచుకోండి.",
        login: "లాగిన్",
        voiceStart: "🎙️ మాట్లాడటం ప్రారంభించండి"
    },
    hi: {
        welcome: "🌾 आपका कृषि साथी",
        heading: "मिलकर बढ़ें,",
        headingHighlight: "बेहतर खेती करें।",
        description: "अपनी भाषा में कृषि मार्गदर्शन पाएं, सेवाएं खोजें और खरीदारों से सीधे जुड़ें।",
        explore: "सेवाएं देखें →",
        voice: "🎙️ FarmConnect से बात करें",
        services: "आज हम आपकी कैसे मदद कर सकते हैं?",
        subtitle: "शुरू करने के लिए एक सेवा चुनें।",
        login: "लॉगिन",
        voiceStart: "🎙️ बोलना शुरू करें"
    },
    kn: {
        welcome: "🌾 ನಿಮ್ಮ ಕೃಷಿ ಸಂಗಾತಿ",
        heading: "ಒಟ್ಟಾಗಿ ಬೆಳೆಯೋಣ,",
        headingHighlight: "ಉತ್ತಮವಾಗಿ ಕೃಷಿ ಮಾಡೋಣ.",
        description: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ, ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ಖರೀದಿದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ.",
        explore: "ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ →",
        voice: "🎙️ FarmConnect ಜೊತೆ ಮಾತನಾಡಿ",
        services: "ಇಂದು ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
        subtitle: "ಪ್ರಾರಂಭಿಸಲು ಒಂದು ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        login: "ಲಾಗಿನ್",
        voiceStart: "🎙️ ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ"
    },
    ta: {
        welcome: "🌾 உங்கள் விவசாயத் துணை",
        heading: "ஒன்றாக வளர்வோம்,",
        headingHighlight: "சிறந்த விவசாயம் செய்வோம்.",
        description: "உங்கள் மொழியில் விவசாய வழிகாட்டுதலைப் பெறுங்கள், சேவைகளைக் கண்டறியுங்கள் மற்றும் வாங்குபவர்களுடன் நேரடியாக இணையுங்கள்.",
        explore: "சேவைகளைப் பாருங்கள் →",
        voice: "🎙️ FarmConnect உடன் பேசுங்கள்",
        services: "இன்று நாங்கள் உங்களுக்கு எப்படி உதவலாம்?",
        subtitle: "தொடங்க ஒரு சேவையைத் தேர்ந்தெடுக்கவும்.",
        login: "உள்நுழைய",
        voiceStart: "🎙️ பேசத் தொடங்குங்கள்"
    }
};

const languageSelect = document.getElementById("languageSelect");

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const closeModalBtn = document.getElementById("closeModalBtn");
const loginError = document.getElementById("loginError");
const loginSubmit = document.getElementById("loginSubmit");

const dashboard = document.getElementById("dashboard");
const dashboardTitle = document.getElementById("dashboardTitle");
const dashboardSubtitle = document.getElementById("dashboardSubtitle");
const dashboardContent = document.getElementById("dashboardContent");

const userName = document.getElementById("userName");
const userRole = document.getElementById("userRole");
const logoutBtn = document.getElementById("logoutBtn");
const assistantSection = document.getElementById("assistantSection");
const assistantChat = document.getElementById("assistantChat");
const assistantForm = document.getElementById("assistantForm");
const assistantInput = document.getElementById("assistantInput");
const assistantMicBtn = document.getElementById("assistantMicBtn");
const assistantSendBtn = document.getElementById("assistantSendBtn");
const assistantStatus = document.getElementById("assistantStatus");

function changeLanguage(language) {
    const content = translations[language] || translations.en;

    document.querySelector(".welcome-tag").textContent = content.welcome;

    document.querySelector(".hero h1").innerHTML =
        `${content.heading}<br><span>${content.headingHighlight}</span>`;

    document.querySelector(".hero-content > p").textContent = content.description;
    document.getElementById("exploreBtn").textContent = content.explore;
    document.getElementById("voiceBtn").textContent = content.voice;
    document.querySelector(".section-heading h2").textContent = content.services;
    document.querySelector(".section-heading p").textContent = content.subtitle;
    loginBtn.textContent = content.login;
    document.getElementById("voiceLargeBtn").textContent = content.voiceStart;

    document.documentElement.lang = language;
}

languageSelect.addEventListener("change", (event) => {
    changeLanguage(event.target.value);
});

document.getElementById("exploreBtn").addEventListener("click", () => {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
});

const serviceMessages = {
    assistant: "AI Farming Assistant",
    crop: "Crop Identification",
    marketplace: "Farmer Marketplace",
    weather: "Weather Updates",
    services: "Agricultural Services",
    guidance: "Farming Guidance"
};

document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("click", () => {
        const service = card.dataset.service;
        alert(`${serviceMessages[service]} will be available soon!`);
    });
});

function openLoginModal() {
    loginError.hidden = true;
    loginError.textContent = "";
    loginModal.hidden = false;
    document.getElementById("fullName").focus();
}

function closeLoginModal() {
    loginModal.hidden = true;
    loginForm.reset();
    loginError.hidden = true;
    loginError.textContent = "";
}

loginBtn.addEventListener("click", openLoginModal);

closeModalBtn.addEventListener("click", closeLoginModal);

loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
        closeLoginModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !loginModal.hidden) {
        closeLoginModal();
    }
});

function showDashboard(user) {
    loginModal.hidden = true;
    dashboard.hidden = false;
    assistantSection.hidden = user.role !== "farmer";

    userName.textContent = user.name;
    userRole.textContent =
        user.role === "farmer" ? "Farmer Account" : "Buyer Account";

    if (user.role === "farmer") {
        dashboardTitle.textContent = `Welcome, ${user.name}!`;
        dashboardSubtitle.textContent =
            "Your farming journey starts here.";

        dashboardContent.innerHTML = `
            <div class="dashboard-card">
                <h3>🌱 AI Farming Assistant</h3>
                <p>Get help with farming questions and crop-related guidance.</p>
            </div>
            <div class="dashboard-card">
                <h3>🌾 Crop Identification</h3>
                <p>Explore crop identification and learn about your crops.</p>
            </div>
            <div class="dashboard-card">
                <h3>🛒 Farmer Marketplace</h3>
                <p>Connect with buyers and explore selling opportunities.</p>
            </div>
            <div class="dashboard-card">
                <h3>🌦️ Weather Updates</h3>
                <p>Weather information and farming updates will appear here.</p>
            </div>
        `;
    } else {
        dashboardTitle.textContent = `Welcome, ${user.name}!`;
        dashboardSubtitle.textContent =
            "Discover agricultural products and connect with farmers.";

        dashboardContent.innerHTML = `
            <div class="dashboard-card">
                <h3>🛒 Browse Crops</h3>
                <p>Explore agricultural products from farmers.</p>
            </div>
            <div class="dashboard-card">
                <h3>🤝 Connect with Farmers</h3>
                <p>Build direct connections with agricultural producers.</p>
            </div>
            <div class="dashboard-card">
                <h3>📦 My Orders</h3>
                <p>Your orders and purchase history will appear here.</p>
            </div>
            <div class="dashboard-card">
                <h3>👤 My Profile</h3>
                <p>Manage your buyer account information.</p>
            </div>
        `;
    }

    dashboard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    loginError.hidden = true;
    loginError.textContent = "";

    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const role = document.getElementById("accountRole").value;

    loginSubmit.disabled = true;
    loginSubmit.textContent = "Please wait...";

    try {
        const response = await fetch(`${API_BASE}/api/auth/demo`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                phone,
                role
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Login failed. Please try again.");
        }

        showDashboard(result.user);
        loginForm.reset();

    } catch (error) {
        loginError.textContent =
            error.message === "Failed to fetch"
                ? "Unable to connect to FarmConnect. Please check whether the backend is running."
                : error.message;

        loginError.hidden = false;

    } finally {
        loginSubmit.disabled = false;
        loginSubmit.textContent = "Login";
    }
});

logoutBtn.addEventListener("click", () => {
    dashboard.hidden = true;
    dashboardContent.innerHTML = "";
    loginForm.reset();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

function startVoiceRecognition(autoSend = false) {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        assistantStatus.textContent =
            "Speech recognition is unavailable. Please type your question.";
        return;
    }

    const recognition = new SpeechRecognition();

    const languageCodes = {
        en: "en-IN",
        te: "te-IN",
        hi: "hi-IN",
        kn: "kn-IN",
        ta: "ta-IN"
    };

    recognition.lang = languageCodes[languageSelect.value] || "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
        assistantStatus.textContent = "Listening... Please speak now.";
    };

    recognition.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        assistantInput.value = spokenText;
        assistantStatus.textContent = "Speech converted to text.";

        if (autoSend) {
            assistantForm.requestSubmit();
        } else {
            assistantInput.focus();
        }
    };

    recognition.onerror = (event) => {
        assistantStatus.textContent =
            `Voice recognition error: ${event.error}. You can type your question instead.`;
    };

    recognition.onend = () => {
        if (assistantStatus.textContent === "Listening... Please speak now.") {
            assistantStatus.textContent = "";
        }
    };

    try {
        recognition.start();
    } catch (error) {
        assistantStatus.textContent = "Unable to start the microphone. Please try again.";
        console.error("Speech recognition error:", error);
    }
}

document.getElementById("voiceBtn").addEventListener("click", () => startVoiceRecognition(true));
document.getElementById("voiceLargeBtn").addEventListener("click", () => startVoiceRecognition(true));
document.getElementById("assistantMicBtn").addEventListener("click", () => startVoiceRecognition(false));

assistantForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = assistantInput.value.trim();
    const language = languageSelect.value;

    if (question.length < 3) {
        assistantStatus.textContent = "Please enter a longer question.";
        return;
    }

    const userMessage = document.createElement("div");
    userMessage.className = "assistant-message user-message";

    const userName = document.createElement("strong");
    userName.textContent = "You";

    const userText = document.createElement("p");
    userText.textContent = question;

    userMessage.append(userName, userText);
    assistantChat.appendChild(userMessage);

    assistantInput.value = "";
    assistantStatus.textContent = "FarmConnect is preparing an answer...";
    assistantSendBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE}/api/assistant/ask`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question,
                language
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to get an answer.");
        }

        const assistantMessage = document.createElement("div");
        assistantMessage.className = "assistant-message";

        const assistantName = document.createElement("strong");
        assistantName.textContent = "FarmConnect Assistant";

        const assistantText = document.createElement("p");
        assistantText.textContent = data.answer;

        const replayButton = document.createElement("button");
        replayButton.type = "button";
        replayButton.className = "voice-replay-btn";
        replayButton.textContent = "🔊 Replay";

        const speechLanguages = {
            en: "en-IN",
            te: "te-IN",
            hi: "hi-IN",
            kn: "kn-IN",
            ta: "ta-IN"
        };

        const answerLanguage = speechLanguages[language] || "en-IN";

        replayButton.addEventListener("click", () => {
            window.speechSynthesis.cancel();

            const replayUtterance = new SpeechSynthesisUtterance(data.answer);
            replayUtterance.lang = answerLanguage;

            window.speechSynthesis.speak(replayUtterance);
        });

        assistantMessage.append(assistantName, assistantText, replayButton);
        assistantChat.appendChild(assistantMessage);

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();

            const speechLanguages = {
                en: "en-IN",
                te: "te-IN",
                hi: "hi-IN",
                kn: "kn-IN",
                ta: "ta-IN"
            };

            const utterance = new SpeechSynthesisUtterance(data.answer);
            utterance.lang = speechLanguages[languageSelect.value] || "en-IN";

            window.speechSynthesis.speak(utterance);
        }

        assistantStatus.textContent = "";

        assistantChat.scrollTop = assistantChat.scrollHeight;

    } catch (error) {
        assistantStatus.textContent =
            "Unable to connect. Please check whether the backend is running.";

        console.error("Assistant error:", error);

    } finally {
        assistantSendBtn.disabled = false;
        assistantInput.focus();
    }
});

document.getElementById("pauseSpeechBtn").addEventListener("click", () => {
    window.speechSynthesis.pause();
});

document.getElementById("resumeSpeechBtn").addEventListener("click", () => {
    window.speechSynthesis.resume();
});

document.getElementById("stopSpeechBtn").addEventListener("click", () => {
    window.speechSynthesis.cancel();
});

changeLanguage("en");

console.log("FarmConnect frontend initialized successfully.");
