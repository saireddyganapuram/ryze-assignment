// Safety validation layer for generated code

const ALLOWED_COMPONENTS = [
  'Button', 'Card', 'Input', 'Table', 
  'Modal', 'Sidebar', 'Navbar', 'Chart'
];

const FORBIDDEN_PATTERNS = [
  /style\s*=\s*\{/i,           // Inline styles
  /className\s*=\s*["'`]/i,    // Custom CSS classes
  /import\s+.*from\s+["'`](?!@\/components)/i,  // Unauthorized imports
  /<style>/i,                  // Style tags
  /tailwind/i,                 // Tailwind references
  /css`/i,                     // CSS-in-JS
  /styled\./i,                 // Styled components
];

/**
 * Validate generated code against safety constraints
 * @param {string} code - The generated React code
 * @returns {Object} - { valid: boolean, violations: string[] }
 */
function validateCode(code) {
  const violations = [];

  // Check for forbidden patterns
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(code)) {
      violations.push(`Forbidden pattern detected: ${pattern.source}`);
    }
  }

  // Check for unauthorized component usage
  const componentRegex = /<(\w+)/g;
  let match;
  const usedComponents = new Set();
  
  while ((match = componentRegex.exec(code)) !== null) {
    const componentName = match[1];
    // Ignore HTML elements and fragments
    if (componentName !== 'div' && 
        componentName !== 'span' && 
        componentName !== 'Fragment' &&
        componentName.charAt(0) === componentName.charAt(0).toUpperCase()) {
      usedComponents.add(componentName);
    }
  }

  for (const component of usedComponents) {
    if (!ALLOWED_COMPONENTS.includes(component)) {
      violations.push(`Unauthorized component used: ${component}`);
    }
  }

  return {
    valid: violations.length === 0,
    violations
  };
}

/**
 * Validate JSON plan structure
 * @param {Object} plan - The JSON plan from Planner
 * @returns {Object} - { valid: boolean, errors: string[] }
 */
function validatePlan(plan) {
  const errors = [];

  // Check required fields
  if (!plan.type || !['full', 'delta'].includes(plan.type)) {
    errors.push('Plan must have type: "full" or "delta"');
  }

  if (!plan.layoutType || !['row', 'column', 'grid'].includes(plan.layoutType)) {
    errors.push('Plan must have valid layoutType: "row", "column", or "grid"');
  }

  if (!Array.isArray(plan.componentList)) {
    errors.push('Plan must have componentList as an array');
  } else {
    // Validate all components are allowed
    for (const component of plan.componentList) {
      if (!ALLOWED_COMPONENTS.includes(component)) {
        errors.push(`Unauthorized component in plan: ${component}`);
      }
    }
  }

  if (!plan.hierarchy || typeof plan.hierarchy !== 'object') {
    errors.push('Plan must have hierarchy object');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitize code by removing potentially dangerous patterns
 * @param {string} code 
 * @returns {string}
 */
function sanitizeCode(code) {
  // Remove any script tags
  code = code.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // Remove event handlers that might be dangerous (keeping onClick, onChange, etc.)
  // This is a basic sanitization - in production, you'd want more sophisticated checks
  
  return code.trim();
}

module.exports = {
  validateCode,
  validatePlan,
  sanitizeCode,
  ALLOWED_COMPONENTS
};
