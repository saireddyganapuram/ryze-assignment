const { callGeminiWithRetry } = require('../services/gemini');
const { EXPLAINER_PROMPT } = require('../utils/prompts');

/**
 * Explainer Agent: Provides human-readable explanation of UI decisions
 * @param {string} generatedCode - The React code that was generated
 * @param {string} userIntent - Original user intent
 * @param {Object} plan - The JSON plan used
 * @returns {Promise<string>} - Plain English explanation
 */
async function explainDecisions(generatedCode, userIntent, plan) {
  try {
    // Build the user prompt
    const userPrompt = `
User Intent: ${userIntent}

Generated Code:
${generatedCode}

Plan Type: ${plan.type}
Layout: ${plan.layoutType}
Components Used: ${plan.componentList.join(', ')}
${plan.changes ? `Changes Made: ${plan.changes}` : ''}

Provide a clear, concise explanation of the UI design decisions.
`;

    // Call Gemini
    const explanation = await callGeminiWithRetry(userPrompt, EXPLAINER_PROMPT);
    
    return explanation.trim();
  } catch (error) {
    console.error('Explainer Error:', error);
    // Return a fallback explanation if the AI fails
    return `Created a ${plan.layoutType} layout using ${plan.componentList.join(', ')} components based on your request.`;
  }
}

module.exports = {
  explainDecisions
};
