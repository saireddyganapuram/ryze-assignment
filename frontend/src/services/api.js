import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Generate a new UI from natural language intent
 * @param {string} intent - User's description of desired UI
 * @param {string|null} sessionId - Optional session ID for continuity
 * @returns {Promise<Object>} - { sessionId, versionId, code, explanation, plan }
 */
export async function generateUI(intent, sessionId = null) {
  try {
    const response = await axios.post(`${API_BASE_URL}/generate`, {
      intent,
      sessionId
    });
    return response.data;
  } catch (error) {
    console.error('Generate UI Error:', error);
    throw new Error(error.response?.data?.details || 'Failed to generate UI');
  }
}

/**
 * Modify existing UI based on new intent
 * @param {string} intent - User's modification request
 * @param {string} sessionId - Session ID
 * @param {string} currentCode - Current UI code
 * @param {Object} currentPlan - Current plan
 * @returns {Promise<Object>} - { sessionId, versionId, code, explanation, plan }
 */
export async function modifyUI(intent, sessionId, currentCode, currentPlan) {
  try {
    const response = await axios.post(`${API_BASE_URL}/modify`, {
      intent,
      sessionId,
      currentCode,
      currentPlan
    });
    return response.data;
  } catch (error) {
    console.error('Modify UI Error:', error);
    throw new Error(error.response?.data?.details || 'Failed to modify UI');
  }
}

/**
 * Get version history for a session
 * @param {string} sessionId 
 * @returns {Promise<Object>} - { sessionId, versions, currentVersion }
 */
export async function getHistory(sessionId) {
  try {
    const response = await axios.get(`${API_BASE_URL}/history/${sessionId}`);
    return response.data;
  } catch (error) {
    console.error('Get History Error:', error);
    throw new Error(error.response?.data?.details || 'Failed to get history');
  }
}

/**
 * Rollback to a previous version
 * @param {string} sessionId 
 * @param {string} versionId 
 * @returns {Promise<Object>} - { sessionId, versionId, code, explanation, plan }
 */
export async function rollback(sessionId, versionId) {
  try {
    const response = await axios.post(`${API_BASE_URL}/rollback`, {
      sessionId,
      versionId
    });
    return response.data;
  } catch (error) {
    console.error('Rollback Error:', error);
    throw new Error(error.response?.data?.details || 'Failed to rollback');
  }
}
