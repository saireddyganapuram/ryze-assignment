const { callGeminiWithRetry } = require('../services/gemini');
const { GENERATOR_PROMPT } = require('../utils/prompts');
const { validateCode, sanitizeCode } = require('../services/validator');

/**
 * Generator Agent: Converts JSON plan into React code
 * @param {Object} plan - JSON plan from Planner
 * @param {string|null} currentCode - Existing code for modifications
 * @returns {Promise<string>} - Valid React JSX code
 */
async function generateCode(plan, currentCode = null) {
  try {
    // Build the user prompt
    let userPrompt = `Plan to Implement:\n${JSON.stringify(plan, null, 2)}\n\n`;
    
    if (currentCode && plan.type === 'delta') {
      userPrompt += `Current Code (modify this):\n${currentCode}\n\n`;
      userPrompt += `Modify the existing code according to the plan. Preserve as much of the original structure as possible.\n\n`;
    } else {
      userPrompt += `Generate new React code based on this plan.\n\n`;
    }
    
    userPrompt += `Remember: Output ONLY the JSX code, no imports, no exports, no explanations.`;

    // Call Gemini
    const response = await callGeminiWithRetry(userPrompt, GENERATOR_PROMPT);
    
    // Clean up the response
    let code = response.trim();
    
    // Remove markdown code blocks if present
    if (code.startsWith('```')) {
      code = code.replace(/```jsx\n?/g, '').replace(/```javascript\n?/g, '').replace(/```\n?/g, '');
    }
    
    // Remove any import/export statements that might have slipped through
    code = code.replace(/^import\s+.*$/gm, '');
    code = code.replace(/^export\s+.*$/gm, '');
    
    // Sanitize the code
    code = sanitizeCode(code);
    
    // Validate the code
    const validation = validateCode(code);
    if (!validation.valid) {
      console.error('Code validation failed:', validation.violations);
      throw new Error(`Generated code violates safety constraints: ${validation.violations.join(', ')}`);
    }
    
    return code.trim();
  } catch (error) {
    console.error('Generator Error:', error);
    throw new Error(`Failed to generate code: ${error.message}`);
  }
}

module.exports = {
  generateCode
};
