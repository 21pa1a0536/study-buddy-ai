const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/', async (req, res) => {
  try {
    const { prompt, history } = req.body;

    if (!prompt) {
      return res.status(400).json({ success: false, message: 'Prompt is required.' });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    
    
    const formattedHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.parts }], 
    }));
    
   
    const chat = model.startChat({ history: formattedHistory });
    
    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    const aiMessageText = response.text();

    
    const aiMessage = { role: 'model', parts: aiMessageText };

    res.json({ success: true, newMessage: aiMessage });

  } catch (error) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ success: false, message: 'Error communicating with AI' });
  }
});

module.exports = router;