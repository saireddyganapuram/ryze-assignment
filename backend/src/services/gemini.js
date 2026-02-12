const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Call Gemini API with a prompt
 * @param {string} userPrompt - The user's input prompt
 * @param {string} systemPrompt - The system instruction/context
 * @returns {Promise<string>} - The AI's response
 */
async function callGemini(userPrompt, systemPrompt = '') {
  try {
    // Use Gemini 3 Flash Preview (current recommended model as of Feb 2026)
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-3-flash-preview',
      systemInstruction: systemPrompt
    });

    const result = await model.generateContent(userPrompt);
    const response = await result.response;
    const text = response.text();
    
    return text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Gemini API call failed: ${error.message}`);
  }
}

/**
 * Call Gemini with retry logic
 * @param {string} userPrompt 
 * @param {string} systemPrompt 
 * @param {number} maxRetries 
 * @returns {Promise<string>}
 */
async function callGeminiWithRetry(userPrompt, systemPrompt = '', maxRetries = 3) {
  let lastError;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await callGemini(userPrompt, systemPrompt);
    } catch (error) {
      lastError = error;
      console.log(`Retry ${i + 1}/${maxRetries} after error:`, error.message);
      
      // Wait before retrying (exponential backoff)
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }
  }
  
  throw lastError;
}

module.exports = {
  callGemini,
  callGeminiWithRetry
};
