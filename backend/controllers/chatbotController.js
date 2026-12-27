const axios = require('axios');

const mockResponses = {
  submit: 'To submit a complaint, go to the "Submit Complaint" section in your dashboard. Enter the grievance details, select the category, attach supporting documents if needed, and click submit.',
  status: 'To check your complaint status, open "My Complaints" in your dashboard. You can see the current status, assigned officer, updates, and any next steps there.',
  process: 'The grievance process is: 1) Submission - you file the complaint, 2) Assignment - a staff officer reviews it, 3) Investigation - evidence is gathered, 4) Resolution - a solution is proposed, and 5) Closure - the complaint is marked resolved.',
  access: 'If you can\'t log in, use the forgot password link or contact support. Make sure you are using the correct student email and password assigned by your university.',
  documents: 'You can attach supporting documents when submitting a complaint. Upload files like screenshots, receipts, or any evidence that helps explain the issue.',
  timeline: 'Resolution time varies by case. Check "My Complaints" for updates; officers generally review new complaints within a few business days.',
  escalate: 'If you want to escalate a grievance, contact the grievance office or follow the escalation procedure in your institution\'s policy. I can also help guide you on what to include.',
  help: 'I\'m here to help with complaints, status tracking, portal access, required documents, and the grievance process. Ask me a specific question to get a precise answer.',
  default: 'I\'m here to help with campus grievance issues. Please ask about submitting a complaint, checking status, the grievance process, documents, access problems, or escalation steps.',
};

const categories = [
  { keywords: ['submit', 'file', 'create', 'lodge', 'register', 'complaint'], response: mockResponses.submit },
  { keywords: ['status', 'track', 'update', 'progress', 'pending', 'resolved', 'closed'], response: mockResponses.status },
  { keywords: ['process', 'flow', 'steps', 'stage', 'procedure', 'investigation', 'resolution'], response: mockResponses.process },
  { keywords: ['login', 'sign in', 'access', 'account', 'password', 'forgot'], response: mockResponses.access },
  { keywords: ['document', 'attachment', 'evidence', 'proof', 'files'], response: mockResponses.documents },
  { keywords: ['time', 'timeline', 'how long', 'when', 'duration'], response: mockResponses.timeline },
  { keywords: ['escalate', 'appeal', 'manager', 'supervisor', 'higher'], response: mockResponses.escalate },
  { keywords: ['help', 'assist', 'support', 'guide'], response: mockResponses.help },
];

function getMockResponse(message) {
  const lower = message.toLowerCase();

  for (const category of categories) {
    if (category.keywords.some((keyword) => lower.includes(keyword))) {
      return category.response;
    }
  }

  return mockResponses.default;
}

async function getGeminiResponse(message, apiKey) {
  try {
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: message.trim() }],
        },
      ],
    };

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`,
      payload,
      { timeout: 30000 }
    );

    return response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  } catch (error) {
    console.error('Gemini API error:', error.response?.data?.error?.message || error.message);
    return null;
  }
}

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ message: 'Please provide a valid message.' });
    }

    let reply;

    if (process.env.GEMINI_API_KEY) {
      reply = await getGeminiResponse(message, process.env.GEMINI_API_KEY);
    }

    if (!reply || !reply.trim()) {
      console.log('Using mock response for:', message);
      reply = getMockResponse(message);
    }

    console.log('Chatbot response:', reply);
    res.json({ reply });
  } catch (error) {
    console.error('Chatbot error:', error.message);
    const fallbackReply = getMockResponse(req.body?.message || '');
    res.json({ reply: fallbackReply });
  }
};
