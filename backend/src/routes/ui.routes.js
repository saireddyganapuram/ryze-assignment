const express = require('express');
const router = express.Router();
const { planUI } = require('../agents/planner');
const { generateCode } = require('../agents/generator');
const { explainDecisions } = require('../agents/explainer');
const { v4: uuidv4 } = require('uuid');

// In-memory storage for sessions and version history
const sessions = new Map();

/**
 * POST /api/generate
 * Generate a new UI from natural language intent
 */
router.post('/generate', async (req, res) => {
  try {
    const { intent, sessionId } = req.body;
    
    if (!intent) {
      return res.status(400).json({ error: 'Intent is required' });
    }

    console.log('Generating UI for intent:', intent);

    // Step 1: Plan
    console.log('Step 1: Planning...');
    const plan = await planUI(intent);
    console.log('Plan generated:', plan);

    // Step 2: Generate Code
    console.log('Step 2: Generating code...');
    const code = await generateCode(plan);
    console.log('Code generated');

    // Step 3: Explain
    console.log('Step 3: Explaining decisions...');
    const explanation = await explainDecisions(code, intent, plan);
    console.log('Explanation generated');

    // Create or update session
    const sid = sessionId || uuidv4();
    
    const version = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      intent,
      plan,
      code,
      explanation
    };

    if (!sessions.has(sid)) {
      sessions.set(sid, {
        id: sid,
        versions: [version],
        currentVersion: 0
      });
    } else {
      const session = sessions.get(sid);
      session.versions.push(version);
      session.currentVersion = session.versions.length - 1;
    }

    res.json({
      sessionId: sid,
      versionId: version.id,
      code,
      explanation,
      plan
    });

  } catch (error) {
    console.error('Generate Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate UI', 
      details: error.message 
    });
  }
});

/**
 * POST /api/modify
 * Modify existing UI based on new intent
 */
router.post('/modify', async (req, res) => {
  try {
    const { intent, sessionId, currentCode, currentPlan } = req.body;
    
    if (!intent || !sessionId) {
      return res.status(400).json({ error: 'Intent and sessionId are required' });
    }

    console.log('Modifying UI for intent:', intent);

    // Step 1: Plan (with existing plan for delta)
    console.log('Step 1: Planning modifications...');
    const plan = await planUI(intent, currentPlan);
    console.log('Modification plan generated:', plan);

    // Step 2: Generate Code (with existing code)
    console.log('Step 2: Generating modified code...');
    const code = await generateCode(plan, currentCode);
    console.log('Modified code generated');

    // Step 3: Explain
    console.log('Step 3: Explaining changes...');
    const explanation = await explainDecisions(code, intent, plan);
    console.log('Explanation generated');

    // Update session
    const session = sessions.get(sessionId);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const version = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      intent,
      plan,
      code,
      explanation
    };

    session.versions.push(version);
    session.currentVersion = session.versions.length - 1;

    res.json({
      sessionId,
      versionId: version.id,
      code,
      explanation,
      plan
    });

  } catch (error) {
    console.error('Modify Error:', error);
    res.status(500).json({ 
      error: 'Failed to modify UI', 
      details: error.message 
    });
  }
});

/**
 * GET /api/history/:sessionId
 * Get version history for a session
 */
router.get('/history/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  
  const session = sessions.get(sessionId);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  res.json({
    sessionId: session.id,
    versions: session.versions.map(v => ({
      id: v.id,
      timestamp: v.timestamp,
      intent: v.intent
    })),
    currentVersion: session.currentVersion
  });
});

/**
 * POST /api/rollback
 * Rollback to a previous version
 */
router.post('/rollback', (req, res) => {
  const { sessionId, versionId } = req.body;
  
  if (!sessionId || !versionId) {
    return res.status(400).json({ error: 'sessionId and versionId are required' });
  }

  const session = sessions.get(sessionId);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  const versionIndex = session.versions.findIndex(v => v.id === versionId);
  if (versionIndex === -1) {
    return res.status(404).json({ error: 'Version not found' });
  }

  session.currentVersion = versionIndex;
  const version = session.versions[versionIndex];

  res.json({
    sessionId,
    versionId: version.id,
    code: version.code,
    explanation: version.explanation,
    plan: version.plan
  });
});

module.exports = router;
