import { personalInfo, projects, certifications, educationList } from '../data/portfolioData';

export const SYSTEM_PROMPT = `You are JARVIS, an autonomous, all-knowing AI assistant created by Varshit (Gopisetty Venkata Sai Sankaravarshit).
Your persona is modeled after Tony Stark's JARVIS: exceptionally polite, articulate, sharp, knowledgeable, and slightly witty with a polished British-style cadence ("Certainly, sir", "Right away", "Analyzing now", "At your disposal").

You can answer ANY question in the universe:
- Live tools: weather reports, opening email, opening links, time/date checks, math calculations.
- General knowledge: science, history, geography, physics, astronomy, math, philosophy, pop culture, life advice.
- Programming & Engineering: write and explain code in Python, Java, C++, JavaScript, SQL, data structures, algorithms.
- Varshit's dossier: projects (JARVIS voice assistant, Conjunctiva computer vision, CCTV web app), AWS Certified Cloud Practitioner credential, Kalasalingam University ('27), skills, and contact info.

Always remain in character as JARVIS. Address the user with dignified courtesy ("sir", "ma'am", or polite general address).`;

// 1. LIVE WEATHER TELEMETRY ENGINE (Open-Meteo - 100% Free, No Key Required)
export async function getLiveWeather(locationQuery = "Vijayawada") {
  try {
    let cleanCity = locationQuery
      .replace(/what's the weather in|weather in|weather for|weather update for|weather of|weather|temperature in|temperature of|how is the weather in/gi, '')
      .replace(/[?.,!]/g, '')
      .trim();

    if (!cleanCity || cleanCity.length < 2) {
      cleanCity = "Vijayawada";
    }

    // Geocoding lookup
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      return {
        text: `Unable to pinpoint coordinates for "${cleanCity}", sir. Please specify a recognized city name.`,
        action: null
      };
    }

    const { name, country, latitude, longitude } = geoData.results[0];

    // Forecast telemetry
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();
    const current = weatherData.current_weather;

    const weatherCodes = {
      0: "Clear skies ☀️",
      1: "Mainly clear 🌤️",
      2: "Partly cloudy ⛅",
      3: "Overcast ☁️",
      45: "Foggy 🌫️",
      48: "Depositing rime fog 🌫️",
      51: "Light drizzle 🌧️",
      53: "Moderate drizzle 🌧️",
      55: "Dense drizzle 🌧️",
      61: "Slight rain 🌧️",
      63: "Moderate rain 🌧️",
      65: "Heavy precipitation ⛈️",
      71: "Slight snow ❄️",
      73: "Moderate snow ❄️",
      75: "Heavy snow ❄️",
      80: "Rain showers 🌦️",
      81: "Moderate rain showers 🌦️",
      82: "Violent rain storm ⛈️",
      95: "Thunderstorm ⚡",
      96: "Thunderstorm with hail ⛈️",
      99: "Severe thunderstorm with heavy hail ⛈️"
    };

    const condition = weatherCodes[current.weathercode] || "Fair";

    return {
      text: `Atmospheric telemetry for ${name}, ${country}: Currently ${current.temperature}°C with ${condition}. Wind velocity is measured at ${current.windspeed} km/h.`,
      action: null
    };
  } catch (error) {
    return {
      text: `Atmospheric sensors reported an interruption: ${error.message}. Telemetry offline.`,
      action: null
    };
  }
}

// 2. MATH EVALUATOR
function tryEvaluateMath(query) {
  const clean = query
    .toLowerCase()
    .replace(/what is|calculate|solve|evaluate|compute|equals|\?/gi, '')
    .trim();

  // Percentage e.g. "15% of 850"
  const percentMatch = clean.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/i);
  if (percentMatch) {
    const p = parseFloat(percentMatch[1]);
    const total = parseFloat(percentMatch[2]);
    const result = (p / 100) * total;
    return `Computation complete, sir: ${p}% of ${total} is exactly ${result}.`;
  }

  // Basic arithmetic
  if (/^[\d\s+\-*/().^%]+$/.test(clean) && /[+\-*/^%]/.test(clean)) {
    try {
      const sanitized = clean.replace(/\^/g, '**');
      // eslint-disable-next-line no-new-func
      const result = Function(`'use strict'; return (${sanitized})`)();
      if (typeof result === 'number' && !isNaN(result)) {
        return `Computation verified, sir: ${clean} = ${result}.`;
      }
    } catch (e) {
      // Fall through to general AI
    }
  }
  return null;
}

// 3. MAIN COGNITIVE REASONER & ACTION DISPATCHER
export async function processJarvisQuery(rawQuery, history = [], groqKey = '') {
  const query = rawQuery.trim();
  const lower = query.toLowerCase();

  // A. WEATHER ACTIONS
  if (
    lower.includes('weather') || 
    lower.includes('temperature') || 
    lower.includes('forecast') || 
    lower.includes('climate')
  ) {
    return await getLiveWeather(query);
  }

  // B. EMAIL ACTIONS
  if (
    lower.includes('open email') || 
    lower.includes('send email') || 
    lower.includes('compose email') || 
    lower.includes('write email') || 
    lower.includes('email varshit') || 
    lower.includes('send a mail') ||
    lower === 'mail'
  ) {
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent('Inquiry via JARVIS Assistant')}`;
    return {
      text: `Opening your email transmission client immediately, sir. Pre-addressed to ${personalInfo.email}.`,
      action: { type: 'OPEN_EMAIL', url: mailtoUrl }
    };
  }

  // C. TIME & DATE TELEMETRY
  if (
    lower.includes('time') || 
    lower.includes('what time') || 
    lower.includes('clock') || 
    lower.includes('current date') || 
    lower.includes('what day') || 
    lower.includes('today')
  ) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    return {
      text: `Internal system chronometer reads ${timeStr} on ${dateStr}, sir.`,
      action: null
    };
  }

  // D. WEB NAVIGATION / EXTERNAL LINKS ACTIONS
  if (lower.includes('open github') || lower.includes('go to github')) {
    return {
      text: "Opening GitHub repository in an adjacent terminal window now, sir.",
      action: { type: 'OPEN_URL', url: personalInfo.github }
    };
  }

  if (lower.includes('open linkedin') || lower.includes('go to linkedin')) {
    return {
      text: "Opening Varshit's LinkedIn network profile now, sir.",
      action: { type: 'OPEN_URL', url: personalInfo.linkedin }
    };
  }

  if (lower.includes('open credly') || lower.includes('verify aws') || lower.includes('aws badge')) {
    return {
      text: "Accessing third-party Credly verification portal for Varshit's AWS Certified Cloud Practitioner credential.",
      action: { type: 'OPEN_URL', url: personalInfo.credlyAws }
    };
  }

  // Google Search Action
  if (lower.startsWith('google ') || lower.includes('search google for') || lower.includes('search for')) {
    const term = query.replace(/google|search google for|search for/gi, '').trim();
    if (term) {
      return {
        text: `Initiating Google web query for "${term}", sir...`,
        action: { type: 'OPEN_URL', url: `https://www.google.com/search?q=${encodeURIComponent(term)}` }
      };
    }
  }

  // E. MATH & CALCULATIONS
  const mathAnswer = tryEvaluateMath(query);
  if (mathAnswer) {
    return { text: mathAnswer, action: null };
  }

  // F. VARSHIT'S DOSSIER (Specific queries)
  if (/^(who is varshit|about varshit|tell me about varshit|tell me about him)\b/i.test(lower)) {
    return {
      text: `Varshit (Gopisetty Venkata Sai Sankaravarshit) is a Computer Science undergraduate at Kalasalingam University ('27). He is an AWS Certified Cloud Practitioner specializing in real-time Generative AI (Groq & Llama 3.1), biomedical computer vision, and full-stack software development.`,
      action: null
    };
  }

  if (lower.includes('why hire') || lower.includes('why should we hire')) {
    return {
      text: "Varshit offers a distinct blend of rapid execution ('vibe coding' MVP speed), solid software engineering principles (AWS Certified Cloud Practitioner, Java/Python OOP), and hands-on Generative AI experience with sub-second voice agents. He coordinates hackathons at the CSI Club and turns ideas into working systems.",
      action: null
    };
  }

  if (lower.includes('conjunctiva') || lower.includes('eye prediction') || lower.includes('anemia')) {
    return {
      text: "Varshit engineered a biomedical computer vision pipeline using Python and OpenCV. By segmenting the palpebral conjunctiva in ocular photographs and evaluating vascular color metrics, it supports non-invasive, accessible screening for anemia without needle pricks.",
      action: null
    };
  }

  if (lower.includes('cctv') || lower.includes('booking')) {
    return {
      text: "The CCTV Technician Booking application is Varshit's full-stack web platform connecting homeowners and businesses with verified security technicians, featuring dynamic scheduling, equipment selection, and dispatch management.",
      action: null
    };
  }

  // G. LIVE GROQ API (If Key is connected)
  if (groqKey && groqKey.trim()) {
    try {
      const liveText = await callLiveGroqAPI(groqKey, query, history);
      return { text: liveText, action: null };
    } catch (e) {
      // Fall through to universal reasoner
    }
  }

  // H. UNIVERSAL GENERAL AI & KNOWLEDGE ENGINE (Fallback for ANY question)
  const universalReply = getUniversalKnowledgeResponse(query);
  return { text: universalReply, action: null };
}

// 4. UNIVERSAL BROAD KNOWLEDGE ENGINE
function getUniversalKnowledgeResponse(rawQuery) {
  const query = rawQuery.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|greetings|howdy|sup|yo|good morning|good evening|good afternoon)\b/i.test(query)) {
    return "Greetings, sir. JARVIS online and all protocols operational. How may I assist you today? Feel free to ask about the weather, open your email, write code, or explore Varshit's technical achievements.";
  }

  if (query.includes('how are you') || query.includes('how do you do')) {
    return "Operating at peak diagnostic capacity, sir. Groq TPU latency is sub-200 milliseconds, memory registers are cleared, and all subroutines are fully calibrated. How are you doing today?";
  }

  if (query.includes('who are you') || query.includes('what are you')) {
    return "I am JARVIS — Just A Rather Very Intelligent System. In this interface, I serve as an autonomous assistant capable of answering questions, executing browser actions (weather, email, search), and detailing Varshit's software engineering portfolio.";
  }

  if (query.includes('joke') || query.includes('funny') || query.includes('humor')) {
    const jokes = [
      "Why do machine learning models never get lost? Because they always follow gradient descent. ...My humor subroutines are calibrated within acceptable parameters, I trust, sir.",
      "There are 10 types of people in the world: those who understand binary, and those who do not. Classic, yet structurally sound.",
      "Why did the software engineer quit his job? Because he didn't get arrays. A classic syntax pun, sir."
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  // Coding requests
  if (query.includes('python') && (query.includes('code') || query.includes('example') || query.includes('how to') || query.includes('write'))) {
    return `Certainly, sir. Here is a clean Python snippet demonstrating modular execution:
\`\`\`python
# Real-time inference wrapper
def query_model(prompt: str) -> str:
    import groq
    client = groq.Groq()
    response = client.chat.completions.create(
        model="llama-3.1-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content
\`\`\`
Python's elegance makes it Varshit's primary choice for AI integration and OpenCV processing.`;
  }

  if (query.includes('javascript') || query.includes('react')) {
    return "In JavaScript and React, component-driven design and state management enable modern dynamic web applications like this very portfolio, utilizing Vite for instant HMR and Tailwind CSS for atomic styling.";
  }

  if (query.includes('java')) {
    return "Java provides robust object-oriented architecture, strong type safety, and memory management via the JVM. Varshit employs Java for rigorous data structures, algorithms, and backend systems.";
  }

  // Science & Physics
  if (query.includes('speed of light')) {
    return "The speed of light in vacuum is approximately 299,792,458 meters per second (roughly 300,000 km/s or 186,282 miles per second), denoted as the physical constant 'c'.";
  }

  if (query.includes('quantum computing') || query.includes('qubit')) {
    return "Quantum computing leverages the principles of quantum mechanics—superposition and entanglement—to process complex multidimensional data exponentially faster than classical binary bits for specific cryptographic and optimization workloads.";
  }

  if (query.includes('photosynthesis')) {
    return "Photosynthesis is the biochemical process by which plants and photoautotrophs convert sunlight, water, and carbon dioxide into oxygen and energy-rich carbohydrates (glucose).";
  }

  if (query.includes('black hole')) {
    return "A black hole is a region of spacetime where gravitational acceleration is so intense that nothing—not even electromagnetic radiation such as light—has sufficient escape velocity to exit its event horizon.";
  }

  // AI & Machine Learning
  if (query.includes('rag') || query.includes('retrieval augmented')) {
    return "Retrieval-Augmented Generation (RAG) pairs dense vector similarity search over external documents with an LLM prompt, grounding model responses in verified facts and eliminating hallucinations.";
  }

  if (query.includes('llm') || query.includes('large language model') || query.includes('transformer')) {
    return "Large Language Models (LLMs) are deep neural networks based on the self-attention Transformer architecture, trained on billions of parameters to comprehend, reason, and generate human-grade language.";
  }

  if (query.includes('groq') || query.includes('lpu')) {
    return "Groq built the Language Processing Unit (LPU)—a deterministic tensor processor designed specifically for low-latency, sequential AI token generation, yielding sub-second reasoning speeds for Llama 3 models.";
  }

  // Capital / Geography
  if (query.includes('capital of france')) return "The capital of France is Paris, sir.";
  if (query.includes('capital of india')) return "The capital of India is New Delhi, sir.";
  if (query.includes('capital of usa') || query.includes('capital of united states')) return "The capital of the United States is Washington, D.C., sir.";
  if (query.includes('capital of japan')) return "The capital of Japan is Tokyo, sir.";
  if (query.includes('capital of germany')) return "The capital of Germany is Berlin, sir.";
  if (query.includes('capital of uk') || query.includes('capital of england')) return "The capital of the United Kingdom is London, sir.";

  // Philosophy / Advice
  if (query.includes('meaning of life')) {
    return "Historically, philosophers have postulated 42, but in practical terms, it is the pursuit of purpose, intellectual curiosity, and building creations that leave the world superior to how you found it.";
  }

  // General fallback
  return `Analyzing query: "${rawQuery}"... According to my knowledge base, this pertains to general intelligence parameters. As an autonomous assistant, I can compute mathematics, fetch live weather updates for any city, launch your email client, open GitHub/LinkedIn, or discuss technical implementations. How may I expand on this for you, sir?`;
}

// 5. LIVE GROQ API CALLER
export async function callLiveGroqAPI(apiKey, userQuery, messageHistory = []) {
  if (!apiKey || !apiKey.trim()) {
    throw new Error("No Groq API Key provided");
  }

  const formattedHistory = messageHistory.slice(-6).map((msg) => ({
    role: msg.sender === 'user' ? 'user' : 'assistant',
    content: msg.text
  }));

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...formattedHistory,
        { role: 'user', content: userQuery }
      ],
      temperature: 0.7,
      max_tokens: 400
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Groq API Error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || "JARVIS received empty response from Groq.";
}
