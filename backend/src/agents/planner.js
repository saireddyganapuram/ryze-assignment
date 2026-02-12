const { callGeminiWithRetry } = require('../services/gemini');
const { PLANNER_PROMPT } = require('../utils/prompts');
const { validatePlan } = require('../services/validator');

/**
 * Planner Agent: Converts user intent into structured JSON plan
 * @param {string} userIntent - Natural language description of desired UI
 * @param {Object|null} currentPlan - Existing plan for modifications
 * @returns {Promise<Object>} - JSON plan with layout and component hierarchy
 */
async function planUI(userIntent, currentPlan = null) {
  try {
    // Build the user prompt
    let userPrompt = `User Intent: ${userIntent}\n\n`;
    
    if (currentPlan) {
      userPrompt += `Existing Plan (modify this):\n${JSON.stringify(currentPlan, null, 2)}\n\n`;
      userPrompt += `Generate a "delta" type plan that describes the modifications.`;
    } else {
      userPrompt += `Generate a "full" type plan for a new UI.`;
    }

    // Call Gemini
    const response = await callGeminiWithRetry(userPrompt, PLANNER_PROMPT);
    
    // Extract JSON from response (in case there's markdown formatting)
    let jsonText = response.trim();
    
    // Remove markdown code blocks if present
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    }
    
    // Parse JSON
    const plan = JSON.parse(jsonText);
    
    // Validate the plan
    const validation = validatePlan(plan);
    if (!validation.valid) {
      throw new Error(`Invalid plan generated: ${validation.errors.join(', ')}`);
    }
    
    return plan;
  } catch (error) {
    console.error('Planner Error:', error);
    throw new Error(`Failed to generate plan: ${error.message}`);
  }
}

module.exports = {
  planUI
};
