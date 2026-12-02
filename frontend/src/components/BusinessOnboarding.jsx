
import { useState } from "react";
import { supabase } from "../lib/supabase";
import "./BusinessOnboarding.css";

const steps = [
  { key: "name", required: true },
  { key: "business_category", required: true },
  { key: "description", required: false },
  { key: "phone", required: false },
  { key: "address", required: false },
  { key: "city", required: false },
  { key: "state", required: false },
];

const translations = {
  "en-IN": {
    title: "Let's build your shop!",
    subtitle: "I'll ask a few simple questions. You can skip optional questions.",
    intro: "Namaste! 👋 Let's get your business online. First, what is your shop's name?",
    questions: [
      "What is your shop's name?",
      "What type of business do you run? For example, Grocery, Clothing or Restaurant.",
      "What does your business sell? Tell me a little about your shop.",
      "What is your shop's contact phone number?",
      "What is your shop's full address?",
      "Which city is your shop located in?",
      "Which state is your shop located in?",
    ],
    placeholders: [
      "Enter your shop name",
      "e.g. Grocery, Clothing, Restaurant",
      "Describe your business",
      "Enter phone number",
      "Enter shop address",
      "Enter city",
      "Enter state",
    ],
    send: "Send answer",
    skip: "Skip this question",
    review: "Your business details are ready!",
    reviewDescription: "Check your details before creating your business.",
    create: "Create my business",
    saving: "Creating your business...",
    name: "Business name",
    category: "Category",
    description: "Description",
    phone: "Phone",
    address: "Address",
    city: "City",
    state: "State",
    storeUrl: "Your store URL",
    success: "Your business has been created!",
    loginError: "Please log in again.",
    invalidName: "Please enter your business name.",
    invalidCategory: "Please enter your business category.",
    saveError: "We couldn't save your business. Please try again.",
    taken: "That store URL is already in use. Please try again.",
    retry: "Try again",
  },

  "kn-IN": {
    title: "ನಿಮ್ಮ ಅಂಗಡಿಯನ್ನು ನಿರ್ಮಿಸೋಣ!",
    subtitle: "ನಾನು ಕೆಲವು ಸರಳ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತೇನೆ. ಅಗತ್ಯವಿಲ್ಲದ ಪ್ರಶ್ನೆಗಳನ್ನು ಬಿಟ್ಟುಬಿಡಬಹುದು.",
    intro: "ನಮಸ್ಕಾರ! 👋 ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಆನ್‌ಲೈನ್‌ಗೆ ತರೋಣ. ಮೊದಲು, ನಿಮ್ಮ ಅಂಗಡಿಯ ಹೆಸರೇನು?",
    questions: [
      "ನಿಮ್ಮ ಅಂಗಡಿಯ ಹೆಸರೇನು?",
      "ನೀವು ಯಾವ ರೀತಿಯ ವ್ಯಾಪಾರ ಮಾಡುತ್ತೀರಿ? ಉದಾಹರಣೆಗೆ, ದಿನಸಿ ಅಂಗಡಿ, ಬಟ್ಟೆ ಅಂಗಡಿ ಅಥವಾ ಹೋಟೆಲ್.",
      "ನಿಮ್ಮ ಅಂಗಡಿಯಲ್ಲಿ ಏನು ಮಾರಾಟ ಮಾಡುತ್ತೀರಿ? ಸ್ವಲ್ಪ ವಿವರಿಸಿ.",
      "ನಿಮ್ಮ ಅಂಗಡಿಯ ಸಂಪರ್ಕ ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಏನು?",
      "ನಿಮ್ಮ ಅಂಗಡಿಯ ಪೂರ್ಣ ವಿಳಾಸ ಏನು?",
      "ನಿಮ್ಮ ಅಂಗಡಿ ಯಾವ ನಗರದಲ್ಲಿದೆ?",
      "ನಿಮ್ಮ ಅಂಗಡಿ ಯಾವ ರಾಜ್ಯದಲ್ಲಿದೆ?",
    ],
    placeholders: [
      "ಅಂಗಡಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      "ಉದಾ: ದಿನಸಿ, ಬಟ್ಟೆ, ಹೋಟೆಲ್",
      "ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಬಗ್ಗೆ ವಿವರಿಸಿ",
      "ದೂರವಾಣಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
      "ಅಂಗಡಿಯ ವಿಳಾಸ ನಮೂದಿಸಿ",
      "ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      "ರಾಜ್ಯದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    ],
    send: "ಉತ್ತರ ಕಳುಹಿಸಿ",
    skip: "ಈ ಪ್ರಶ್ನೆಯನ್ನು ಬಿಟ್ಟುಬಿಡಿ",
    review: "ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿವರಗಳು ಸಿದ್ಧವಾಗಿವೆ!",
    reviewDescription: "ವ್ಯಾಪಾರವನ್ನು ರಚಿಸುವ ಮೊದಲು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    create: "ನನ್ನ ವ್ಯಾಪಾರವನ್ನು ರಚಿಸಿ",
    saving: "ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    name: "ವ್ಯಾಪಾರದ ಹೆಸರು",
    category: "ವರ್ಗ",
    description: "ವಿವರಣೆ",
    phone: "ದೂರವಾಣಿ",
    address: "ವಿಳಾಸ",
    city: "ನಗರ",
    state: "ರಾಜ್ಯ",
    storeUrl: "ನಿಮ್ಮ ಅಂಗಡಿಯ URL",
    success: "ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ!",
    loginError: "ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
    invalidName: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಂಗಡಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    invalidCategory: "ದಯವಿಟ್ಟು ವ್ಯಾಪಾರದ ವರ್ಗವನ್ನು ನಮೂದಿಸಿ.",
    saveError: "ವ್ಯಾಪಾರವನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    taken: "ಈ ಅಂಗಡಿಯ URL ಈಗಾಗಲೇ ಬಳಕೆಯಲ್ಲಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  },

  "hi-IN": {
    title: "आइए आपकी दुकान बनाएँ!",
    subtitle: "मैं आपसे कुछ आसान सवाल पूछूँगा। वैकल्पिक सवाल छोड़ सकते हैं।",
    intro: "नमस्ते! 👋 आइए आपके व्यवसाय को ऑनलाइन लाएँ। सबसे पहले, आपकी दुकान का नाम क्या है?",
    questions: [
      "आपकी दुकान का नाम क्या है?",
      "आप किस प्रकार का व्यवसाय चलाते हैं? जैसे किराना, कपड़े या रेस्टोरेंट।",
      "आपकी दुकान में क्या बिकता है? थोड़ा बताइए।",
      "आपकी दुकान का संपर्क फोन नंबर क्या है?",
      "आपकी दुकान का पूरा पता क्या है?",
      "आपकी दुकान किस शहर में है?",
      "आपकी दुकान किस राज्य में है?",
    ],
    placeholders: [
      "दुकान का नाम लिखें",
      "जैसे किराना, कपड़े, रेस्टोरेंट",
      "अपने व्यवसाय के बारे में बताएँ",
      "फोन नंबर लिखें",
      "दुकान का पता लिखें",
      "शहर का नाम लिखें",
      "राज्य का नाम लिखें",
    ],
    send: "जवाब भेजें",
    skip: "यह सवाल छोड़ें",
    review: "आपके व्यवसाय की जानकारी तैयार है!",
    reviewDescription: "व्यवसाय बनाने से पहले जानकारी जाँच लें।",
    create: "मेरा व्यवसाय बनाएँ",
    saving: "व्यवसाय बनाया जा रहा है...",
    name: "व्यवसाय का नाम",
    category: "श्रेणी",
    description: "विवरण",
    phone: "फोन",
    address: "पता",
    city: "शहर",
    state: "राज्य",
    storeUrl: "आपकी दुकान का URL",
    success: "आपका व्यवसाय सफलतापूर्वक बन गया!",
    loginError: "कृपया फिर से लॉगिन करें।",
    invalidName: "कृपया दुकान का नाम लिखें।",
    invalidCategory: "कृपया व्यवसाय की श्रेणी लिखें।",
    saveError: "व्यवसाय सेव नहीं हो सका। फिर से कोशिश करें।",
    taken: "यह दुकान URL पहले से इस्तेमाल हो रहा है।",
    retry: "फिर से कोशिश करें",
  },
};

const fieldLabels = [
  "name",
  "category",
  "description",
  "phone",
  "address",
  "city",
  "state",
];

function makeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function BusinessOnboarding({
  user,
  language,
  onComplete,
}) {
  const t = translations[language] || translations["en-IN"];

  const [answers, setAnswers] = useState({
    name: "",
    business_category: "",
    description: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: t.intro },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);
  const [storeSlug, setStoreSlug] = useState("");

  function addAssistantMessage(text) {
    setMessages((previous) => [
      ...previous,
      { role: "assistant", text },
    ]);
  }

  function submitAnswer(event) {
    event.preventDefault();

    const currentStep = steps[step];
    const cleanAnswer = answer.trim();

    if (!cleanAnswer && currentStep.required) {
      setError(
        step === 0 ? t.invalidName : t.invalidCategory
      );
      return;
    }

    const value = cleanAnswer;

    const updatedAnswers = {
      ...answers,
      [currentStep.key]: value,
    };

    setAnswers(updatedAnswers);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: value || (language === "kn-IN" ? "ಬಿಟ್ಟುಬಿಡಿ" : language === "hi-IN" ? "छोड़ें" : "Skipped"),
      },
    ]);

    setAnswer("");
    setError("");

    const nextStep = step + 1;

    if (nextStep < steps.length) {
      setStep(nextStep);
      addAssistantMessage(t.questions[nextStep]);
    } else {
      setAnswers(updatedAnswers);
      setStep(steps.length);
      addAssistantMessage(t.review);
    }
  }

  async function createBusiness() {
    if (!user?.id) {
      setError(t.loginError);
      return;
    }

    setLoading(true);
    setError("");

    let createdBusinessId = null;

    try {
      // Generate a URL-friendly slug. Kannada or Hindi names
      // may not contain Latin characters, so provide a fallback.
      const baseSlug =
        makeSlug(answers.name) ||
        `my-store-${user.id.slice(0, 6)}`;

      let finalSlug = baseSlug;
      let suffix = 2;

      while (true) {
        const { data: existing, error: checkError } = await supabase
          .from("businesses")
          .select("id")
          .eq("slug", finalSlug)
          .maybeSingle();

        if (checkError) throw checkError;
        if (!existing) break;

        finalSlug = `${baseSlug}-${suffix}`;
        suffix += 1;
      }

      const { data: business, error: businessError } = await supabase
        .from("businesses")
        .insert({
          owner_id: user.id,
          name: answers.name.trim(),
          business_category: answers.business_category.trim(),
          slug: finalSlug,
          description: answers.description.trim() || null,
          phone: answers.phone.trim() || null,
          address: answers.address.trim() || null,
          city: answers.city.trim() || null,
          state: answers.state.trim() || null,
          is_published: false,
        })
        .select()
        .single();

      if (businessError) throw businessError;

      createdBusinessId = business.id;

      const { error: settingsError } = await supabase
        .from("business_settings")
        .insert({
          business_id: business.id,
          preferred_language: language || "en-IN",
          theme: "dark",
          delivery_enabled: false,
          cod_enabled: true,
          upi_enabled: false,
        });

      if (settingsError) throw settingsError;

      setStoreSlug(finalSlug);
      setCreated(true);
      onComplete(business);
    } catch (err) {
      console.error("Business onboarding error:", err);

      if (createdBusinessId) {
        await supabase
          .from("businesses")
          .delete()
          .eq("id", createdBusinessId);
      }

      if (err.code === "23505") {
        setError(t.taken);
      } else {
        setError(err.message || t.saveError);
      }
    } finally {
      setLoading(false);
    }
  }

  const reviewFields = [
    ["name", answers.name],
    ["category", answers.business_category],
    ["description", answers.description],
    ["phone", answers.phone],
    ["address", answers.address],
    ["city", answers.city],
    ["state", answers.state],
  ];

  return (
    <section className="onboarding-screen">
      <div className="onboarding-card conversational-onboarding">
        <div className="account-logo">✦</div>

        <h2>{t.title}</h2>
        <p className="onboarding-description">{t.subtitle}</p>

        <div className="onboarding-progress">
          <div
            className="onboarding-progress-fill"
            style={{
              width: `${Math.min((step / steps.length) * 100, 100)}%`,
            }}
          />
        </div>

        <div className="onboarding-chat" aria-live="polite">
          {messages.map((item, index) => (
            <div
              className={`onboarding-message ${item.role}`}
              key={index}
            >
              {item.role === "assistant" && (
                <span className="onboarding-avatar">✦</span>
              )}
              <div className="onboarding-bubble">{item.text}</div>
            </div>
          ))}
        </div>

        {step < steps.length && (
          <form
            className="onboarding-answer-form"
            onSubmit={submitAnswer}
          >
            <input
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder={t.placeholders[step]}
              maxLength={step === 0 ? 100 : 500}
              autoFocus
            />

            <button className="primary-button" type="submit">
              {t.send} →
            </button>

            {!steps[step].required && (
              <button
                className="onboarding-skip"
                type="button"
                onClick={() => {
                  setAnswer("");
                  submitAnswer({
                    preventDefault: () => {},
                  });
                }}
              >
                {t.skip}
              </button>
            )}
          </form>
        )}

        {step === steps.length && (
          <div className="onboarding-review">
            <p className="onboarding-description">
              {t.reviewDescription}
            </p>

            {reviewFields.map(([key, value]) =>
              value ? (
                <div className="onboarding-review-row" key={key}>
                  <strong>{t[key]}</strong>
                  <span>{value}</span>
                </div>
              ) : null
            )}

            <div className="onboarding-review-row">
              <strong>{t.storeUrl}</strong>
              <span>
  /shop/{storeSlug || makeSlug(answers.name) || `my-store-${user?.id?.slice(0, 6) || "shop"}`}
</span>
            </div>

            {error && <p className="notice">{error}</p>}

            <button
              className="primary-button"
              type="button"
              onClick={createBusiness}
              disabled={loading || created}
            >
              {loading ? t.saving : created ? t.success : t.create}
            </button>
          </div>
        )}

        {error && step < steps.length && (
          <p className="notice">{error}</p>
        )}
      </div>
    </section>
  );
}
