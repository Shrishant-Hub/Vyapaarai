import CustomerStorefront from "./components/CustomerStorefront";
import OwnerDashboard from "./components/OwnerDashboard";
import ProductSetup from "./components/ProductSetup";
import BusinessOnboarding from "./components/BusinessOnboarding";
import { useEffect, useState, useRef } from "react";
import { supabase } from "./lib/supabase";
import "./App.css";

const languages = [
  { code: "en-IN", name: "English" },
  { code: "kn-IN", name: "ಕನ್ನಡ" },
  { code: "hi-IN", name: "हिन्दी" },
];

const translations = {
  "en-IN": {
    tagline: "Your business. Your language. Your future.",
    heading: "How can I help your business?",
    description: "Speak or type. Let's build your business together.",
    speak: "Tap to speak",
    listening: "Listening...",
    type: "Type your message...",
    typeInstead: "Type instead",
    login: "Login",
    signup: "Create account",
    chooseLanguage: "Choose your language",
    assistant: "VyapaarAI Assistant",
    assistantIntro: "Hello! Tell me about your business. I'll help you take it online.",
    send: "Send",
    home: "Home",
    back: "Back",
    welcomeBack: "Welcome back!",
    loginDescription: "Log in to continue your business journey.",
    signupDescription: "Create an account to get started.",
    name: "Your name",
    email: "Email address",
    password: "Password",
    loginButton: "Login",
    signupButton: "Create account",
    noAccount: "New to VyapaarAI?",
    haveAccount: "Already have an account?",
    createHere: "Create account",
    loginHere: "Login",
    role: "Choose your account type",
    owner: "Business Owner",
    customer: "Customer",
    deliveryPartner: "Delivery Partner",
    accountCreated: "Account created! Please check your email to verify your account before logging in.",
    loggedIn: "Login successful!",
    logout: "Logout",
    roleWelcome: "Welcome to VyapaarAI!",
    roleDescription: "Your account is ready. Your personalized experience will be built next.",
    profileError: "Your account was created, but we couldn't load your profile. Please contact support.",
    demoReply: "Thanks for sharing! Your message has been received in this demo. We will connect the AI assistant next.",
    voiceUnsupported: "Voice input is not supported in this browser. Please use Chrome or type your message.",
    voiceError: "Couldn't capture your voice. Please try again or type your message.",
    voiceCaptured: "Voice captured! You can now send your message.",
    footer: "Made for every business, in every language.",
  },

  "kn-IN": {
    tagline: "ನಿಮ್ಮ ವ್ಯಾಪಾರ. ನಿಮ್ಮ ಭಾಷೆ. ನಿಮ್ಮ ಭವಿಷ್ಯ.",
    heading: "ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    description: "ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ. ಒಟ್ಟಿಗೆ ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಬೆಳೆಸೋಣ.",
    speak: "ಮಾತನಾಡಲು ಒತ್ತಿರಿ",
    listening: "ಕೇಳುತ್ತಿದ್ದೇನೆ...",
    type: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...",
    typeInstead: "ಟೈಪ್ ಮಾಡಿ",
    login: "ಲಾಗಿನ್",
    signup: "ಖಾತೆ ರಚಿಸಿ",
    chooseLanguage: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    assistant: "VyapaarAI ಸಹಾಯಕ",
    assistantIntro: "ನಮಸ್ಕಾರ! ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಬಗ್ಗೆ ತಿಳಿಸಿ. ಅದನ್ನು ಆನ್‌ಲೈನ್‌ಗೆ ತರಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
    send: "ಕಳುಹಿಸಿ",
    home: "ಮುಖಪುಟ",
    back: "ಹಿಂದೆ",
    welcomeBack: "ಮತ್ತೆ ಸ್ವಾಗತ!",
    loginDescription: "ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ.",
    signupDescription: "ಪ್ರಾರಂಭಿಸಲು ಖಾತೆಯನ್ನು ರಚಿಸಿ.",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    loginButton: "ಲಾಗಿನ್",
    signupButton: "ಖಾತೆ ರಚಿಸಿ",
    noAccount: "VyapaarAI ಗೆ ಹೊಸಬರೇ?",
    haveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    createHere: "ಖಾತೆ ರಚಿಸಿ",
    loginHere: "ಲಾಗಿನ್",
    role: "ನಿಮ್ಮ ಖಾತೆಯ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ",
    owner: "ವ್ಯಾಪಾರ ಮಾಲೀಕರು",
    customer: "ಗ್ರಾಹಕರು",
    deliveryPartner: "ವಿತರಣಾ ಪಾಲುದಾರರು",
    accountCreated: "ಖಾತೆ ರಚಿಸಲಾಗಿದೆ! ಲಾಗಿನ್ ಮಾಡುವ ಮೊದಲು ನಿಮ್ಮ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.",
    loggedIn: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ!",
    logout: "ಲಾಗ್ ಔಟ್",
    roleWelcome: "VyapaarAI ಗೆ ಸ್ವಾಗತ!",
    roleDescription: "ನಿಮ್ಮ ಖಾತೆ ಸಿದ್ಧವಾಗಿದೆ. ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅನುಭವವನ್ನು ಮುಂದಿನ ಹಂತದಲ್ಲಿ ನಿರ್ಮಿಸುತ್ತೇವೆ.",
    profileError: "ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಲಾಗಿದೆ, ಆದರೆ ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ.",
    demoReply: "ಧನ್ಯವಾದಗಳು! ಈ ಡೆಮೊದಲ್ಲಿ ನಿಮ್ಮ ಸಂದೇಶ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಮುಂದಿನ ಹಂತದಲ್ಲಿ AI ಸಹಾಯಕವನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
    voiceUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. Chrome ಬಳಸಿ ಅಥವಾ ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ.",
    voiceError: "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
    voiceCaptured: "ನಿಮ್ಮ ಧ್ವನಿ ದಾಖಲಾಗಿದೆ! ಈಗ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.",
    footer: "ಪ್ರತಿ ವ್ಯಾಪಾರಕ್ಕೂ, ಪ್ರತಿ ಭಾಷೆಯಲ್ಲೂ.",
  },

  "hi-IN": {
    tagline: "आपका व्यवसाय। आपकी भाषा। आपका भविष्य।",
    heading: "मैं आपके व्यवसाय की कैसे मदद कर सकता हूँ?",
    description: "बोलें या लिखें। आइए मिलकर आपका व्यवसाय आगे बढ़ाएँ।",
    speak: "बोलने के लिए दबाएँ",
    listening: "सुन रहा हूँ...",
    type: "अपना संदेश लिखें...",
    typeInstead: "लिखकर बताएं",
    login: "लॉगिन",
    signup: "खाता बनाएँ",
    chooseLanguage: "अपनी भाषा चुनें",
    assistant: "VyapaarAI सहायक",
    assistantIntro: "नमस्ते! अपने व्यवसाय के बारे में बताइए। मैं इसे ऑनलाइन लाने में मदद करूँगा।",
    send: "भेजें",
    home: "होम",
    back: "वापस",
    welcomeBack: "वापस स्वागत है!",
    loginDescription: "अपने व्यवसाय की यात्रा जारी रखने के लिए लॉगिन करें।",
    signupDescription: "शुरू करने के लिए अपना खाता बनाएँ।",
    name: "आपका नाम",
    email: "ईमेल पता",
    password: "पासवर्ड",
    loginButton: "लॉगिन",
    signupButton: "खाता बनाएँ",
    noAccount: "VyapaarAI पर नए हैं?",
    haveAccount: "पहले से खाता है?",
    createHere: "खाता बनाएँ",
    loginHere: "लॉगिन",
    role: "अपने खाते का प्रकार चुनें",
    owner: "व्यवसाय मालिक",
    customer: "ग्राहक",
    deliveryPartner: "डिलीवरी पार्टनर",
    accountCreated: "खाता बन गया! लॉगिन करने से पहले अपना ईमेल सत्यापित करें।",
    loggedIn: "लॉगिन सफल हुआ!",
    logout: "लॉगआउट",
    roleWelcome: "VyapaarAI में आपका स्वागत है!",
    roleDescription: "आपका खाता तैयार है। आपका व्यक्तिगत अनुभव अगले चरण में बनाया जाएगा।",
    profileError: "आपका खाता बन गया, लेकिन प्रोफ़ाइल लोड नहीं हो सकी।",
    demoReply: "जानकारी देने के लिए धन्यवाद! इस डेमो में आपका संदेश मिल गया है। अगले चरण में AI सहायक जोड़ेंगे।",
    voiceUnsupported: "इस ब्राउज़र में आवाज़ की सुविधा उपलब्ध नहीं है। Chrome इस्तेमाल करें या संदेश लिखें।",
    voiceError: "आपकी आवाज़ समझ नहीं आई। फिर से कोशिश करें या लिखें।",
    voiceCaptured: "आवाज़ दर्ज हो गई! अब आप संदेश भेज सकते हैं।",
    footer: "हर व्यवसाय के लिए, हर भाषा में।",
  },
};

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("vyapaarai-theme") || "dark"
  );

  const [language, setLanguage] = useState(
    () => localStorage.getItem("vyapaarai-language") || "en-IN"
  );

  const [screen, setScreen] = useState("welcome");
  const [message, setMessage] = useState("");
  const [listening, setListening] = useState(false);
  const [notice, setNotice] = useState("");
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const imageInputRef = useRef(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [business, setBusiness] = useState(null);
  const t = translations[language] || translations["en-IN"];

  // Theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("vyapaarai-theme", theme);
  }, [theme]);

  // Language
  useEffect(() => {
    localStorage.setItem("vyapaarai-language", language);
  }, [language]);

  // Check existing login and listen for login/logout changes
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        setNotice(error.message);
      }

      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return;

      setSession(newSession);

      if (!newSession) {
        setProfile(null);
        setScreen("welcome");
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);


  // Load profile whenever a user is logged in
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!session) {
        setProfile(null);
        return;
      }

      // 1. Load user profile
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, role, preferred_language")
        .eq("id", session.user.id)
        .single();

      if (!active) return;

      if (error) {
        console.error("Profile loading error:", error.message);
        setNotice(t.profileError);
        return;
      }

      setProfile(data);

      if (data.preferred_language) {
        setLanguage(data.preferred_language);
      }

      // 2. Check whether the owner has a business
      if (data.role === "owner") {
        const {
          data: business,
          error: businessError,
        } = await supabase
          .from("businesses")
          .select("id, name, slug")
          .eq("owner_id", session.user.id)
          .maybeSingle();

        if (!active) return;

        if (businessError) {
          console.error("Business loading error:", businessError.message);
          setNotice("Could not load your business. Please try again.");
          return;
        }

        // 3. Send owner to the correct screen
        if (business) {
  setBusiness(business);
  setScreen("roleHome");
} else {
  setBusiness(null);
  setScreen("businessOnboarding");
}
      } else {
        // Customers and delivery partners
        setScreen("roleHome");
      }

      setNotice("");
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [session]);


  function changeLanguage(event) {
    setLanguage(event.target.value);
    setNotice("");
  }

  function goHome() {
    setScreen(session ? "roleHome" : "welcome");
    setNotice("");
    setListening(false);
  }

  function openAssistant() {
    setScreen("assistant");
    setNotice("");
  }
  function handleImageSelect(file) {
  if (!file) return;

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    setNotice("Please select a JPG, PNG or WebP image.");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    setNotice("Image must be smaller than 5 MB.");
    return;
  }

  setSelectedImage(file);
  setNotice("");

  const reader = new FileReader();

  reader.onload = () => {
    setImagePreview(reader.result);
  };

  reader.onerror = () => {
    setNotice("Could not preview this image. Please try another.");
    setSelectedImage(null);
    setImagePreview("");
  };

  reader.readAsDataURL(file);
}

function handleDrop(event) {
  event.preventDefault();
  setIsDragging(false);

  const file = event.dataTransfer.files?.[0];

  if (file) {
    handleImageSelect(file);
  }
}

function removeSelectedImage() {
  setSelectedImage(null);
  setImagePreview("");

  if (imageInputRef.current) {
    imageInputRef.current.value = "";
  }
}

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setNotice(t.voiceUnsupported);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
      setNotice(t.listening);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage((previous) =>
        previous ? `${previous} ${transcript}` : transcript
      );
      setNotice(t.voiceCaptured);
    };

    recognition.onerror = () => {
      setNotice(t.voiceError);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    setScreen("assistant");

    try {
      recognition.start();
    } catch {
      setListening(false);
      setNotice(t.voiceError);
    }
  }




async function sendMessage(event) {
  event.preventDefault();

  const text = message.trim();
  const imageToSend = selectedImage;
  const previewToShow = imagePreview;

  if ((!text && !imageToSend) || sending) return;

  const userMessage = {
    role: "user",
    text: text || "Please analyse this image.",
    image: previewToShow || "",
  };

  setMessages((previous) => [...previous, userMessage]);
  setMessage("");
  removeSelectedImage();
  setNotice("");
  setSending(true);

  try {
    let imageBase64 = null;

    if (imageToSend) {
      imageBase64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          const result = reader.result;
          resolve(result.split(",")[1]);
        };

        reader.onerror = () => {
          reject(new Error("Could not read the selected image."));
        };

        reader.readAsDataURL(imageToSend);
      });
    }

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"}/api/chat/message`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",

          // Send logged-in user's authentication token
          ...(session?.access_token
            ? {
                Authorization: `Bearer ${session.access_token}`,
              }
            : {}),
        },

        body: JSON.stringify({
          message: text,
          language,

          // Send selected business ID
          business_id: business?.id || null,

          history: messages.map((item) => ({
            role: item.role,
            content: item.text,
          })),

          image_base64: imageBase64,
          image_mime_type: imageToSend?.type || null,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      throw new Error(
        errorData.detail || "AI assistant could not respond."
      );
    }

    const data = await response.json();

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        text: data.reply,
      },
    ]);

  } catch (error) {
    console.error("Chat API error:", error);

    setNotice(
      error.message ||
      "Sorry, couldn't connect to the AI assistant."
    );

  } finally {
    setSending(false);
  }
}




  function openAccount(type) {
    setScreen(type);
    setNotice("");
    setFullName("");
    setEmail("");
    setPassword("");
  }

  // Real Supabase signup and login
  async function handleAccountSubmit(event) {
    event.preventDefault();
    setNotice("");
    setLoading(true);

    try {
      if (screen === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              preferred_language: language,
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          setNotice(t.loggedIn);
        } else {
          setNotice(t.accountCreated);
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        setNotice(t.loggedIn);
      }
    } catch (error) {
      setNotice(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setNotice(error.message);
    } else {
      setProfile(null);
      setBusiness(null);
      setScreen("welcome");
      setNotice("");
      setMessages([]);
    }

    setLoading(false);
  }
   // Customer storefront route
  if (window.location.pathname.startsWith("/shop/")) {
    return (
      <CustomerStorefront
        language={language}
        onLanguageChange={setLanguage}
      />
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={goHome} aria-label="VyapaarAI home">
          <span className="brand-symbol">✦</span>
          <span>VyapaarAI</span>
        </button>

        <div className="topbar-actions">
          <label className="language-control">
            <span className="sr-only">{t.chooseLanguage}</span>
            <select value={language} onChange={changeLanguage}>
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <button
            className="theme-toggle"
            onClick={() =>
              setTheme((current) => current === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </header>

      {screen === "welcome" && (
        <section className="welcome-screen">
          <div className="welcome-content">
            <p className="tagline">{t.tagline}</p>

            <h1>{t.heading}</h1>
            <p className="welcome-description">{t.description}</p>

            <button
              className={`mic-button ${listening ? "is-listening" : ""}`}
              onClick={startListening}
              aria-label={t.speak}
            >
              <span className="mic-icon">🎙</span>
            </button>

            <p className="mic-caption">
              {listening ? t.listening : t.speak}
            </p>

            <button className="type-link" onClick={openAssistant}>
              <span>⌨</span>
              {t.typeInstead}
              <span>→</span>
            </button>

            <div className="welcome-actions">
              <button
                className="icon-action"
                onClick={() => openAccount("login")}
              >
                <span className="action-icon login-icon">↪</span>
                <span>{t.login}</span>
              </button>

              <button
                className="icon-action"
                onClick={() => openAccount("signup")}
              >
                <span className="action-icon signup-icon">＋</span>
                <span>{t.signup}</span>
              </button>
            </div>

            {notice && <p className="notice">{notice}</p>}
          </div>
        </section>
      )}

      {screen === "assistant" && (
        <section className="assistant-screen">
          <div className="assistant-heading">
            <div className="assistant-avatar">✦</div>
            <div>
              <h2>{t.assistant}</h2>
              <p>{t.tagline}</p>
            </div>
            <button className="back-button" onClick={goHome}>
              ← {t.home}
            </button>
          </div>

          <div
  className={`chat-area ${isDragging ? "is-dragging" : ""}`}
  onDragOver={(event) => {
    event.preventDefault();
    setIsDragging(true);
  }}
  onDragLeave={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false);
    }
  }}
  onDrop={handleDrop}
>
            <div className="chat-message assistant">
              <span className="message-avatar">✦</span>
              <div className="message-bubble">{t.assistantIntro}</div>
            </div>

            {messages.map((item, index) => (
              <div className={`chat-message ${item.role}`} key={index}>
                {item.role === "assistant" && (
                  <span className="message-avatar">✦</span>
                )}
                <div className="message-bubble">{item.text}</div>
              </div>
            ))}
            {sending && (
  <div className="chat-message assistant">
    <span className="message-avatar">✦</span>
    <div className="message-bubble">
      {language === "kn-IN"
        ? "VyapaarAI ಉತ್ತರಿಸುತ್ತಿದೆ..."
        : language === "hi-IN"
          ? "VyapaarAI जवाब दे रहा है..."
          : "VyapaarAI is typing..."}
    </div>
  </div>
)}
          </div>

          {notice && <p className="notice">{notice}</p>}

          
<form className="chat-input-area" onSubmit={sendMessage}>
  {imagePreview && (
    <div className="chat-image-preview">
      <img src={imagePreview} alt="Selected product" />

      <button
        type="button"
        onClick={removeSelectedImage}
        aria-label="Remove selected image"
        className="remove-image-button"
      >
        ×
      </button>
    </div>
  )}

  <input
    ref={imageInputRef}
    type="file"
    accept="image/jpeg,image/png,image/webp"
    hidden
    onChange={(event) => {
      handleImageSelect(event.target.files?.[0]);
      event.target.value = "";
    }}
  />

  <button
    type="button"
    className="input-attach"
    onClick={() => imageInputRef.current?.click()}
    aria-label="Attach product image"
    title="Attach image"
    disabled={sending}
  >
    📎
  </button>

  <button
    type="button"
    className="input-mic"
    onClick={startListening}
    aria-label={t.speak}
  >
    🎙
  </button>

  <input
    value={message}
    onChange={(event) => setMessage(event.target.value)}
    placeholder={t.type}
    aria-label={t.type}
  />

  <button
    type="submit"
    className="send-button"
    disabled={(!message.trim() && !selectedImage) || sending}
    aria-label={t.send}
  >
    {sending ? "…" : "↑"}
  </button>
</form>

        </section>
      )}

      {(screen === "login" || screen === "signup") && (
        <section className="account-screen">
          <div className="account-card">
            <button className="back-button" onClick={goHome}>
              ← {t.back}
            </button>

            <div className="account-logo">✦</div>

            <h2>{screen === "login" ? t.welcomeBack : t.signup}</h2>
            <p>
              {screen === "login" ? t.loginDescription : t.signupDescription}
            </p>

            <form onSubmit={handleAccountSubmit}>
              {screen === "signup" && (
                <>
                  <label>
                    {t.name}
                    <input
                      required
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder={t.name}
                      autoComplete="name"
                    />
                  </label>
                </>
              )}

              <label>
                {t.email}
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t.email}
                  autoComplete="email"
                />
              </label>

              <label>
                {t.password}
                <input
                  required
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t.password}
                  autoComplete={
                    screen === "login" ? "current-password" : "new-password"
                  }
                />
              </label>

              <button
                className="primary-button"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : screen === "login"
                    ? t.loginButton
                    : t.signupButton}
              </button>
            </form>

            {notice && <p className="notice">{notice}</p>}

            <p className="account-switch">
              {screen === "login" ? t.noAccount : t.haveAccount}
              <button
                type="button"
                onClick={() =>
                  openAccount(screen === "login" ? "signup" : "login")
                }
              >
                {screen === "login" ? t.createHere : t.loginHere}
              </button>
            </p>
          </div>
        </section>
      )}

{screen === "businessOnboarding" && profile && (
  <BusinessOnboarding
    user={session.user}
    language={language}
    onComplete={(createdBusiness) => {
      setBusiness(createdBusiness);
      setScreen("productSetup");
      setNotice("");
    }}
  />
)}
      {screen === "productSetup" && business && (
  <ProductSetup
    business={business}
    language={language}
    onComplete={() => {
      setScreen("roleHome");
      setNotice("");
    }}
  />
)}

      {screen === "roleHome" && profile && (
  profile.role === "owner" && business ? (
    <OwnerDashboard
  business={business}
  language={language}
  onAddProducts={() => setScreen("productSetup")}
  onOpenAssistant={openAssistant}
  onLogout={handleLogout}
/>
  ) : (
    <section className="account-screen">
      <div className="account-card">
        <div className="account-logo">✦</div>
        <h2>{t.roleWelcome}</h2>
        <p>{profile.full_name}</p>
        <p>{profile.role === "customer" ? t.customer : t.deliveryPartner}</p>
        <p>{t.roleDescription}</p>
        <button
          className="primary-button"
          onClick={handleLogout}
          disabled={loading}
        >
          {loading ? "Please wait..." : t.logout}
        </button>
      </div>
    </section>
  )
)}

      <footer className="app-footer">
        <span>✦ VyapaarAI</span>
        <span>{t.footer}</span>
      </footer>
    </main>
  );
}

export default App;
