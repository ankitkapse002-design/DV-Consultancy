export type ChatLocale = "en" | "hi" | "mr";

export type FlowId =
  | "job_seeker"
  | "employer"
  | "career_guidance"
  | "overseas_job"
  | "overseas_education";

export interface QuestionStep {
  key: string;
  label: string;
  prompt: string;
  optional?: boolean;
  type?: "text" | "phone" | "email" | "number";
  options?: string[];
}

export interface LocalePack {
  languageName: string;
  greeting: string;
  assistantName: string;
  statusOnline: string;
  welcome: string;
  changeLanguage: string;
  back: string;
  restart: string;
  skipOptional: string;
  inputPlaceholder: string;
  send: string;
  summaryTitle: string;
  privacyNotice: string;
  consentLabel: string;
  confirmSubmit: string;
  editAnswers: string;
  submittedPersisted: string;
  submittedPreparedOnly: string;
  submitFailed: string;
  disclaimerOverseasJob: string;
  disclaimerOverseasEdu: string;
  errors: {
    required: string;
    phone: string;
    email: string;
  };
  menuOptions: {
    id: FlowId | "info" | "talk_team";
    label: string;
  }[];
  infoTopics: {
    id: string;
    title: string;
    body: string;
  }[];
  flows: Record<FlowId, QuestionStep[]>;
}

export const CHAT_LOCALES: Record<ChatLocale, LocalePack> = {
  en: {
    languageName: "English",
    greeting: "Hi! How can I help you?",
    assistantName: "DV Assistant",
    statusOnline: "Available",
    welcome:
      "Hello! Welcome to D V Consultancy. I'm DV Assistant. I can help you with recruitment, career opportunities, career guidance, and our consultancy services. How may I assist you today?",
    changeLanguage: "Language",
    back: "Back",
    restart: "Restart",
    skipOptional: "Skip (Optional)",
    inputPlaceholder: "Type your answer...",
    send: "Send",
    summaryTitle: "Enquiry Summary — Please Review",
    privacyNotice:
      "Privacy Notice: Your details are requested solely so D V Consultancy can respond to your enquiry and are never displayed publicly.",
    consentLabel: "I consent to sharing these details with D V Consultancy for my enquiry.",
    confirmSubmit: "Confirm & Submit",
    editAnswers: "Go Back & Edit",
    submittedPersisted:
      "Thank you. Your enquiry has been submitted to D V Consultancy's team.",
    submittedPreparedOnly:
      "Your enquiry summary has been prepared, but live server delivery is not yet configured. Please use the verified Nagpur office contact options below or copy your summary.",
    submitFailed: "Unable to submit right now. Your details are preserved — please try again.",
    disclaimerOverseasJob:
      "Note: D V Consultancy provides guidance only and does not guarantee overseas placement, employment, or visas.",
    disclaimerOverseasEdu:
      "Note: D V Consultancy provides counselling only and does not guarantee admission, scholarships, or visa approval.",
    errors: {
      required: "Please enter a response to continue.",
      phone: "Please enter a valid contact number (7–20 digits).",
      email: "Please enter a valid email address or click Skip.",
    },
    menuOptions: [
      { id: "job_seeker", label: "I am looking for a job" },
      { id: "employer", label: "I am an employer looking for candidates" },
      { id: "career_guidance", label: "I need career guidance" },
      { id: "overseas_job", label: "I need overseas recruitment guidance" },
      { id: "overseas_education", label: "I need overseas education guidance" },
      { id: "info", label: "I want to know more about D V Consultancy" },
      { id: "talk_team", label: "Talk to the team" },
    ],
    infoTopics: [
      {
        id: "about",
        title: "About D V Consultancy",
        body: "D V Consultancy is a Nagpur-based recruitment, manpower placement, and career guidance consultancy located at 618, Pushpa Apartment, Near Khobragade Hospital, Indora Square, Kamptee Road, Nagpur, Maharashtra.",
      },
      {
        id: "recruitment",
        title: "Recruitment & Manpower Placement",
        body: "We assist job seekers and employers across IT, Banking & Finance, Healthcare, Manufacturing, Engineering, BPO, Sales & Marketing, and Administration.",
      },
      {
        id: "counselling",
        title: "Career, Resume & Interview Support",
        body: "We provide one-on-one career counselling, resume structure refinement, and interview preparation to help candidates present their true strengths.",
      },
      {
        id: "overseas",
        title: "Overseas Guidance",
        body: "We offer structured orientation for international employment pathways and overseas education counselling, without making false guarantees on visas or admissions.",
      },
    ],
    flows: {
      job_seeker: [
        { key: "fullName", label: "Full Name", prompt: "May I know your full name?" },
        { key: "phone", label: "Contact Number", prompt: "What is your contact number?", type: "phone" },
        { key: "email", label: "Email", prompt: "Your email address? (Optional)", type: "email", optional: true },
        { key: "qualification", label: "Qualification", prompt: "What is your highest educational qualification?" },
        { key: "field", label: "Field / Industry", prompt: "Which field or industry are you interested in?" },
        { key: "location", label: "Preferred Location", prompt: "What is your preferred job location?" },
        {
          key: "experience",
          label: "Experience",
          prompt: "How many years of work experience do you have?",
          options: ["Fresher", "1–2 years", "3–5 years", "More than 5 years"],
        },
        {
          key: "employmentType",
          label: "Employment Type",
          prompt: "What type of employment are you looking for?",
          options: ["Full-time", "Part-time", "Internship", "Any suitable opportunity"],
        },
      ],
      employer: [
        { key: "companyName", label: "Company Name", prompt: "What is your company or organisation name?" },
        { key: "fullName", label: "Contact Person", prompt: "May I have the contact person's full name?" },
        { key: "phone", label: "Contact Number", prompt: "What is the best contact number to reach you?", type: "phone" },
        { key: "email", label: "Business Email", prompt: "Business email address? (Optional)", type: "email", optional: true },
        { key: "industry", label: "Industry", prompt: "Which industry does your organisation operate in?" },
        { key: "manpowerType", label: "Manpower Required", prompt: "What type of manpower or job role do you need?" },
        { key: "vacancies", label: "Vacancies", prompt: "How many vacancies do you need to fill?" },
        { key: "timeline", label: "Hiring Timeline", prompt: "What is your preferred hiring timeline?" },
        { key: "notes", label: "Additional Notes", prompt: "Any additional requirements? (Optional)", optional: true },
      ],
      career_guidance: [
        { key: "fullName", label: "Full Name", prompt: "May I know your full name?" },
        { key: "phone", label: "Contact Number", prompt: "What is your contact number?", type: "phone" },
        { key: "education", label: "Education", prompt: "What is your current education or qualification?" },
        {
          key: "stage",
          label: "Career Stage",
          prompt: "Which stage best describes you right now?",
          options: ["Student", "Fresher", "Working professional", "Career change"],
        },
        { key: "area", label: "Guidance Area", prompt: "Which area would you like guidance on?" },
      ],
      overseas_job: [
        { key: "fullName", label: "Full Name", prompt: "May I know your full name?" },
        { key: "phone", label: "Contact Number", prompt: "What is your contact number?", type: "phone" },
        { key: "email", label: "Email", prompt: "Email address? (Optional)", type: "email", optional: true },
        { key: "qualification", label: "Qualification", prompt: "What is your qualification or trade certification?" },
        { key: "role", label: "Industry / Role", prompt: "Which industry or job role are you interested in?" },
        { key: "country", label: "Preferred Country", prompt: "Which destination country are you exploring?" },
        { key: "experience", label: "Work Experience", prompt: "How many years of relevant work experience do you have?" },
      ],
      overseas_education: [
        { key: "fullName", label: "Full Name", prompt: "May I know your full name?" },
        { key: "phone", label: "Contact Number", prompt: "What is your contact number?", type: "phone" },
        { key: "email", label: "Email", prompt: "Email address? (Optional)", type: "email", optional: true },
        { key: "qualification", label: "Highest Qualification", prompt: "What is your highest completed qualification?" },
        { key: "course", label: "Preferred Course", prompt: "Which course or program are you interested in?" },
        { key: "country", label: "Destination Country", prompt: "Which destination country are you considering?" },
        { key: "timeline", label: "Admission Timeline", prompt: "What is your expected admission intake or timeline?" },
      ],
    },
  },

  hi: {
    languageName: "हिन्दी",
    greeting: "नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?",
    assistantName: "DV असिस्टेंट",
    statusOnline: "उपलब्ध",
    welcome:
      "नमस्ते! D V Consultancy में आपका स्वागत है। मैं DV असिस्टेंट हूँ। मैं आपको नौकरी, भर्ती सहायता, करियर मार्गदर्शन और हमारी सेवाओं के बारे में मदद कर सकता हूँ। आज मैं आपकी क्या सहायता कर सकता हूँ?",
    changeLanguage: "भाषा",
    back: "पीछे",
    restart: "फिर से शुरू करें",
    skipOptional: "छोड़ें (वैकल्पिक)",
    inputPlaceholder: "यहाँ लिखें...",
    send: "भेजें",
    summaryTitle: "आपकी जानकारी का सारांश — कृपया जांचें",
    privacyNotice:
      "गोपनीयता सूचना: आपका संपर्क विवरण केवल आपकी पूछताछ का उत्तर देने के लिए लिया जाता है और इसे सार्वजनिक नहीं किया जाता।",
    consentLabel: "मैं अपनी पूछताछ के लिए यह जानकारी D V Consultancy के साथ साझा करने की सहमति देता/देती हूँ।",
    confirmSubmit: "पुष्टि करें और सबमिट करें",
    editAnswers: "पीछे जाकर सुधारें",
    submittedPersisted:
      "धन्यवाद। आपकी पूछताछ D V Consultancy की टीम को सफलतापूर्वक भेज दी गई है।",
    submittedPreparedOnly:
      "आपकी पूछताछ का सारांश तैयार हो गया है, लेकिन अभी लाइव सर्वर डिलीवरी सेट नहीं है। कृपया नीचे दिए गए नागपुर कार्यालय विवरण से संपर्क करें।",
    submitFailed: "अभी सबमिट करने में समस्या आई। आपकी जानकारी सुरक्षित है — कृपया पुनः प्रयास करें।",
    disclaimerOverseasJob:
      "सूचना: D V Consultancy केवल मार्गदर्शन प्रदान करती है; विदेश में नौकरी या वीज़ा की कोई गारंटी नहीं दी जाती।",
    disclaimerOverseasEdu:
      "सूचना: D V Consultancy केवल शैक्षणिक मार्गदर्शन देती है; प्रवेश, छात्रवृत्ति या वीज़ा की गारंटी नहीं दी जाती।",
    errors: {
      required: "आगे बढ़ने के लिए कृपया उत्तर दर्ज करें।",
      phone: "कृपया सही मोबाइल/संपर्क नंबर दर्ज करें।",
      email: "कृपया सही ईमेल दर्ज करें या 'छोड़ें' दबाएँ।",
    },
    menuOptions: [
      { id: "job_seeker", label: "मुझे नौकरी की तलाश है" },
      { id: "employer", label: "मैं नियोक्ता हूँ (उम्मीदवार चाहिए)" },
      { id: "career_guidance", label: "मुझे करियर मार्गदर्शन चाहिए" },
      { id: "overseas_job", label: "मुझे विदेश में नौकरी का मार्गदर्शन चाहिए" },
      { id: "overseas_education", label: "मुझे विदेश में पढ़ाई का मार्गदर्शन चाहिए" },
      { id: "info", label: "D V Consultancy के बारे में जानें" },
      { id: "talk_team", label: "हमारी टीम से बात करें" },
    ],
    infoTopics: [
      {
        id: "about",
        title: "D V Consultancy के बारे में",
        body: "D V Consultancy नागपुर, महाराष्ट्र (618, पुष्पा अपार्टमेंट, खोबरागड़े अस्पताल के पास, इंदोरा स्क्वायर, कामठी रोड) में स्थित एक भर्ती और करियर परामर्श संस्था है।",
      },
      {
        id: "recruitment",
        title: "भर्ती और मैनपावर प्लेसमेंट",
        body: "हम IT, बैंकिंग, हेल्थकेयर, मैन्युफैक्चरिंग, इंजीनियरिंग, BPO, सेल्स और प्रशासनिक क्षेत्रों में सहायता प्रदान करते हैं।",
      },
      {
        id: "counselling",
        title: "करियर, रिज्यूमे और इंटरव्यू सहायता",
        body: "हम व्यक्तिगत करियर काउंसलिंग, रिज्यूमे सुधार और इंटरव्यू तैयारी में मार्गदर्शन करते हैं।",
      },
      {
        id: "overseas",
        title: "विदेश मार्गदर्शन",
        body: "हम विदेश में रोजगार और उच्च शिक्षा के लिए पारदर्शी मार्गदर्शन देते हैं (बिना किसी झूठे वादे के)।",
      },
    ],
    flows: {
      job_seeker: [
        { key: "fullName", label: "पूरा नाम", prompt: "कृपया अपना पूरा नाम बताइए?" },
        { key: "phone", label: "संपर्क नंबर", prompt: "आपका मोबाइल या संपर्क नंबर क्या है?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "आपका ईमेल पता? (वैकल्पिक)", type: "email", optional: true },
        { key: "qualification", label: "शिक्षा", prompt: "आपकी उच्चतम शैक्षणिक योग्यता क्या है?" },
        { key: "field", label: "क्षेत्र / उद्योग", prompt: "आप किस क्षेत्र या उद्योग में नौकरी चाहते हैं?" },
        { key: "location", label: "पसंदीदा स्थान", prompt: "आप किस शहर या स्थान पर काम करना चाहते हैं?" },
        {
          key: "experience",
          label: "अनुभव",
          prompt: "आपको कितने वर्षों का कार्य अनुभव है?",
          options: ["फ्रेशर", "1–2 वर्ष", "3–5 वर्ष", "5 वर्ष से अधिक"],
        },
        {
          key: "employmentType",
          label: "नौकरी का प्रकार",
          prompt: "आप किस प्रकार की नौकरी तलाश रहे हैं?",
          options: ["फुल-टाइम", "पार्ट-टाइम", "इंटर्नशिप", "कोई भी उपयुक्त अवसर"],
        },
      ],
      employer: [
        { key: "companyName", label: "कंपनी का नाम", prompt: "आपकी कंपनी या संस्था का नाम क्या है?" },
        { key: "fullName", label: "संपर्क व्यक्ति", prompt: "संपर्क व्यक्ति का पूरा नाम बताइए?" },
        { key: "phone", label: "संपर्क नंबर", prompt: "संपर्क करने के लिए फोन नंबर क्या है?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "कंपनी का ईमेल पता? (वैकल्पिक)", type: "email", optional: true },
        { key: "industry", label: "उद्योग", prompt: "आपकी कंपनी किस उद्योग से जुड़ी है?" },
        { key: "manpowerType", label: "आवश्यक पद", prompt: "आपको किस प्रकार के कर्मचारी या पद की आवश्यकता है?" },
        { key: "vacancies", label: "पदों की संख्या", prompt: "कुल कितने पदों के लिए भर्ती करनी है?" },
        { key: "timeline", label: "समय-सीमा", prompt: "आप कब तक भर्ती करना चाहते हैं?" },
        { key: "notes", label: "अन्य विवरण", prompt: "कोई अन्य विशेष आवश्यकता? (वैकल्पिक)", optional: true },
      ],
      career_guidance: [
        { key: "fullName", label: "पूरा नाम", prompt: "कृपया अपना पूरा नाम बताइए?" },
        { key: "phone", label: "संपर्क नंबर", prompt: "आपका संपर्क नंबर क्या है?", type: "phone" },
        { key: "education", label: "शिक्षा", prompt: "आपकी वर्तमान शिक्षा या योग्यता क्या है?" },
        {
          key: "stage",
          label: "वर्तमान स्थिति",
          prompt: "आपकी वर्तमान करियर स्थिति क्या है?",
          options: ["छात्र (Student)", "फ्रेशर", "कार्यरत पेशेवर", "करियर बदलाव"],
        },
        { key: "area", label: "मार्गदर्शन का विषय", prompt: "आपको किस विषय में करियर मार्गदर्शन चाहिए?" },
      ],
      overseas_job: [
        { key: "fullName", label: "पूरा नाम", prompt: "कृपया अपना पूरा नाम बताइए?" },
        { key: "phone", label: "संपर्क नंबर", prompt: "आपका संपर्क नंबर क्या है?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "ईमेल पता? (वैकल्पिक)", type: "email", optional: true },
        { key: "qualification", label: "योग्यता", prompt: "आपकी शैक्षणिक या तकनीकी योग्यता क्या है?" },
        { key: "role", label: "कार्य क्षेत्र", prompt: "आप किस उद्योग या पद में रुचि रखते हैं?" },
        { key: "country", label: "पसंदीदा देश", prompt: "आप किस देश के लिए जानकारी चाहते हैं?" },
        { key: "experience", label: "अनुभव", prompt: "आपके पास कितने वर्षों का अनुभव है?" },
      ],
      overseas_education: [
        { key: "fullName", label: "पूरा नाम", prompt: "कृपया अपना पूरा नाम बताइए?" },
        { key: "phone", label: "संपर्क नंबर", prompt: "आपका संपर्क नंबर क्या है?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "ईमेल पता? (वैकल्पिक)", type: "email", optional: true },
        { key: "qualification", label: "योग्यता", prompt: "आपकी उच्चतम पूर्ण योग्यता क्या है?" },
        { key: "course", label: "पसंदीदा कोर्स", prompt: "आप कौन सा कोर्स करना चाहते हैं?" },
        { key: "country", label: "पसंदीदा देश", prompt: "आप किस देश में पढ़ाई करने पर विचार कर रहे हैं?" },
        { key: "timeline", label: "प्रवेश समय", prompt: "आप किस इनटेक या समय में प्रवेश चाहते हैं?" },
      ],
    },
  },

  mr: {
    languageName: "मराठी",
    greeting: "नमस्कार! मी तुमची कशी मदत करू शकतो?",
    assistantName: "DV असिस्टंट",
    statusOnline: "उपलब्ध",
    welcome:
      "नमस्कार! D V Consultancy मध्ये आपले स्वागत आहे। मी DV असिस्टंट आहे। मी तुम्हाला नोकरी, भरती सहाय्य, करिअर मार्गदर्शन आणि आमच्या सेवांबद्दल मदत करू शकतो। आज मी तुम्हाला कशी मदत करू?",
    changeLanguage: "भाषा",
    back: "मागे",
    restart: "पुन्हा सुरू करा",
    skipOptional: "वगळा (ऐच्छिक)",
    inputPlaceholder: "येथे लिहा...",
    send: "पाठवा",
    summaryTitle: "तुमच्या माहितीचा सारांश — कृपया तपासा",
    privacyNotice:
      "गोपनीयता सूचना: तुमची संपर्क माहिती केवळ तुमच्या चौकशीला उत्तर देण्यासाठी वापरली जाते आणि ती सार्वजनिक केली जात नाही.",
    consentLabel: "माझ्या चौकशीसाठी ही माहिती D V Consultancy सोबत शेअर करण्यास माझी संमती आहे.",
    confirmSubmit: "खात्री करा आणि पाठवा",
    editAnswers: "मागे जाऊन दुरुस्त करा",
    submittedPersisted:
      "धन्यवाद! तुमची चौकशी D V Consultancy च्या टीमकडे यशस्वीरित्या पाठवली आहे.",
    submittedPreparedOnly:
      "तुमच्या चौकशीचा सारांश तयार आहे, परंतु सध्या थेट सर्व्हर वितरण सेट केलेले नाही. कृपया खालील नागपूर कार्यालयाच्या पत्त्यावर संपर्क साधा.",
    submitFailed: "सध्या पाठवण्यात अडचण आली. तुमची माहिती सुरक्षित आहे — कृपया पुन्हा प्रयत्न करा.",
    disclaimerOverseasJob:
      "सूचना: D V Consultancy केवळ मार्गदर्शन देते; परदेशातील नोकरी किंवा व्हिसाची कोणतीही हमी दिली जात नाही.",
    disclaimerOverseasEdu:
      "सूचना: D V Consultancy केवळ शैक्षणिक मार्गदर्शन देते; प्रवेश, शिष्यवृत्ती किंवा व्हिसाची हमी दिली जात नाही.",
    errors: {
      required: "पुढे जाण्यासाठी कृपया उत्तर द्या.",
      phone: "कृपया वैध संपर्क क्रमांक टाका.",
      email: "कृपया वैध ईमेल टाका किंवा 'वगळा' निवडा.",
    },
    menuOptions: [
      { id: "job_seeker", label: "मला नोकरीची संधी हवी आहे" },
      { id: "employer", label: "मी नियोक्ता आहे (उमेदवार हवे आहेत)" },
      { id: "career_guidance", label: "मला करिअर मार्गदर्शन हवे आहे" },
      { id: "overseas_job", label: "परदेशातील नोकरीसाठी मार्गदर्शन हवे आहे" },
      { id: "overseas_education", label: "परदेशातील शिक्षणासाठी मार्गदर्शन हवे आहे" },
      { id: "info", label: "D V Consultancy बद्दल अधिक जाणून घ्या" },
      { id: "talk_team", label: "टीमशी संपर्क साधा" },
    ],
    infoTopics: [
      {
        id: "about",
        title: "D V Consultancy विषयी",
        body: "D V Consultancy ही नागपूर, महाराष्ट्र (618, पुष्पा अपार्टमेंट, खोबरागडे हॉस्पिटलजवळ, इंदोरा स्क्वेअर, कामठी रोड) येथील भरती आणि करिअर मार्गदर्शन संस्था आहे.",
      },
      {
        id: "recruitment",
        title: "भरती आणि मनुष्यबळ सेवा",
        body: "आम्ही IT, बँकिंग, आरोग्यसेवा, उत्पादन, अभियांत्रिकी, BPO, विक्री आणि प्रशासन क्षेत्रात मदत करतो.",
      },
      {
        id: "counselling",
        title: "करिअर, रेझ्युमे आणि मुलाखत मार्गदर्शन",
        body: "उमेदवारांना योग्य दिशा मिळावी यासाठी आम्ही करिअर समुपदेशन, रेझ्युमे सुधारणा आणि मुलाखतीची तयारी करून घेतो.",
      },
      {
        id: "overseas",
        title: "परदेश मार्गदर्शन",
        body: "परदेशातील नोकरी आणि शिक्षणासाठी आम्ही प्रामाणिक मार्गदर्शन देतो (कोणत्याही खोट्या हमीशिवाय).",
      },
    ],
    flows: {
      job_seeker: [
        { key: "fullName", label: "पूर्ण नाव", prompt: "कृपया तुमचे पूर्ण नाव सांगा?" },
        { key: "phone", label: "संपर्क क्रमांक", prompt: "तुमचा मोबाइल किंवा संपर्क क्रमांक काय आहे?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "तुमचा ईमेल पत्ता? (ऐच्छिक)", type: "email", optional: true },
        { key: "qualification", label: "शिक्षण", prompt: "तुमचे सर्वोच्च शिक्षण काय आहे?" },
        { key: "field", label: "क्षेत्र", prompt: "तुम्हाला कोणत्या क्षेत्रात किंवा उद्योगात काम करायचे आहे?" },
        { key: "location", label: "पसंतीचे ठिकाण", prompt: "तुम्हाला कोणत्या शहरात नोकरी हवी आहे?" },
        {
          key: "experience",
          label: "अनुभव",
          prompt: "तुम्हाला कामाचा किती वर्षांचा अनुभव आहे?",
          options: ["फ्रेशर", "1–2 वर्षे", "3–5 वर्षे", "5 वर्षांपेक्षा जास्त"],
        },
        {
          key: "employmentType",
          label: "नोकरीचा प्रकार",
          prompt: "तुम्ही कोणत्या प्रकारची नोकरी शोधत आहात?",
          options: ["फुल-टाइम", "पार्ट-टाइम", "इंटर्नशिप", "कोणतीही योग्य संधी"],
        },
      ],
      employer: [
        { key: "companyName", label: "कंपनीचे नाव", prompt: "तुमच्या कंपनीचे किंवा संस्थेचे नाव काय आहे?" },
        { key: "fullName", label: "संपर्क व्यक्ती", prompt: "संपर्क व्यक्तीचे पूर्ण नाव सांगा?" },
        { key: "phone", label: "संपर्क क्रमांक", prompt: "संपर्कासाठी फोन क्रमांक काय आहे?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "कंपनीचा ईमेल पत्ता? (ऐच्छिक)", type: "email", optional: true },
        { key: "industry", label: "उद्योग", prompt: "तुमची कंपनी कोणत्या उद्योगात काम करते?" },
        { key: "manpowerType", label: "आवश्यक पद", prompt: "तुम्हाला कोणत्या प्रकारचे कर्मचारी हवे आहेत?" },
        { key: "vacancies", label: "रिक्त जागा", prompt: "एकूण किती जागा भरायच्या आहेत?" },
        { key: "timeline", label: "कालावधी", prompt: "तुम्हाला भरती कधीपर्यंत हवी आहे?" },
        { key: "notes", label: "इतर माहिती", prompt: "काही अतिरिक्त आवश्यकता असल्यास सांगा? (ऐच्छिक)", optional: true },
      ],
      career_guidance: [
        { key: "fullName", label: "पूर्ण नाव", prompt: "कृपया तुमचे पूर्ण नाव सांगा?" },
        { key: "phone", label: "संपर्क क्रमांक", prompt: "तुमचा संपर्क क्रमांक काय आहे?", type: "phone" },
        { key: "education", label: "शिक्षण", prompt: "तुमचे सध्याचे शिक्षण किंवा पात्रता काय आहे?" },
        {
          key: "stage",
          label: "करिअर टप्पा",
          prompt: "सध्या तुमची परिस्थिती कोणती आहे?",
          options: ["विद्यार्थी", "फ्रेशर", "कार्यरत व्यावसायिक", "करिअर बदल"],
        },
        { key: "area", label: "मार्गदर्शन विषय", prompt: "तुम्हाला कोणत्या विषयावर मार्गदर्शन हवे आहे?" },
      ],
      overseas_job: [
        { key: "fullName", label: "पूर्ण नाव", prompt: "कृपया तुमचे पूर्ण नाव सांगा?" },
        { key: "phone", label: "संपर्क क्रमांक", prompt: "तुमचा संपर्क क्रमांक काय आहे?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "ईमेल पत्ता? (ऐच्छिक)", type: "email", optional: true },
        { key: "qualification", label: "पात्रता", prompt: "तुमचे शिक्षण किंवा तांत्रिक पात्रता काय आहे?" },
        { key: "role", label: "काम / उद्योग", prompt: "तुम्ही कोणत्या क्षेत्रात किंवा पदासाठी इच्छुक आहात?" },
        { key: "country", label: "देश", prompt: "तुम्ही कोणत्या देशासाठी माहिती शोधत आहात?" },
        { key: "experience", label: "अनुभव", prompt: "तुमचा कामाचा अनुभव किती वर्षांचा आहे?" },
      ],
      overseas_education: [
        { key: "fullName", label: "पूर्ण नाव", prompt: "कृपया तुमचे पूर्ण नाव सांगा?" },
        { key: "phone", label: "संपर्क क्रमांक", prompt: "तुमचा संपर्क क्रमांक काय आहे?", type: "phone" },
        { key: "email", label: "ईमेल", prompt: "ईमेल पत्ता? (ऐच्छिक)", type: "email", optional: true },
        { key: "qualification", label: "पात्रता", prompt: "तुमचे पूर्ण झालेले सर्वोच्च शिक्षण कोणते?" },
        { key: "course", label: "अभ्यासक्रम", prompt: "तुम्हाला कोणता कोर्स करायचा आहे?" },
        { key: "country", label: "देश", prompt: "तुम्ही कोणत्या देशात शिक्षणाचा विचार करत आहात?" },
        { key: "timeline", label: "प्रवेश वेळ", prompt: "तुम्ही कोणत्या प्रवेश सत्राची योजना करत आहात?" },
      ],
    },
  },
};
