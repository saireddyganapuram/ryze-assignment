import { useState } from 'react';
import ChatPanel from './ui/ChatPanel';
import CodeEditor from './ui/CodeEditor';
import LivePreview from './ui/LivePreview';
import VersionHistory from './ui/VersionHistory';
import { generateUI, modifyUI, rollback } from './services/api';
import './App.css';

function App() {
    const [messages, setMessages] = useState([]);
    const [code, setCode] = useState('');
    const [plan, setPlan] = useState(null);
    const [sessionId, setSessionId] = useState(null);
    const [versions, setVersions] = useState([]);
    const [currentVersion, setCurrentVersion] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGenerate = async (intent) => {
        setLoading(true);
        setError(null);

        // Add user message
        setMessages(prev => [...prev, { type: 'user', content: intent }]);

        try {
            const result = await generateUI(intent, sessionId);

            // Update state
            setCode(result.code);
            setPlan(result.plan);
            setSessionId(result.sessionId);

            // Add AI message with explanation
            setMessages(prev => [...prev, {
                type: 'ai',
                content: 'UI generated successfully!',
                explanation: result.explanation
            }]);

            // Update version history
            setVersions(prev => [...prev, {
                id: result.versionId,
                timestamp: new Date().toISOString(),
                intent
            }]);
            setCurrentVersion(versions.length);

        } catch (err) {
            setError(err.message);
            setMessages(prev => [...prev, {
                type: 'ai',
                content: `Error: ${err.message}`
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleModify = async (intent) => {
        if (!sessionId || !code || !plan) {
            setError('No existing UI to modify');
            return;
        }

        setLoading(true);
        setError(null);

        // Add user message
        setMessages(prev => [...prev, { type: 'user', content: intent }]);

        try {
            const result = await modifyUI(intent, sessionId, code, plan);

            // Update state
            setCode(result.code);
            setPlan(result.plan);

            // Add AI message with explanation
            setMessages(prev => [...prev, {
                type: 'ai',
                content: 'UI modified successfully!',
                explanation: result.explanation
            }]);

            // Update version history
            setVersions(prev => [...prev, {
                id: result.versionId,
                timestamp: new Date().toISOString(),
                intent
            }]);
            setCurrentVersion(versions.length);

        } catch (err) {
            setError(err.message);
            setMessages(prev => [...prev, {
                type: 'ai',
                content: `Error: ${err.message}`
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleRollback = async (versionId) => {
        if (!sessionId) return;

        setLoading(true);
        setError(null);

        try {
            const result = await rollback(sessionId, versionId);

            // Update state
            setCode(result.code);
            setPlan(result.plan);

            // Find the version index
            const versionIndex = versions.findIndex(v => v.id === versionId);
            setCurrentVersion(versionIndex);

            // Add AI message
            setMessages(prev => [...prev, {
                type: 'ai',
                content: `Rolled back to version ${versionIndex + 1}`,
                explanation: result.explanation
            }]);

        } catch (err) {
            setError(err.message);
            setMessages(prev => [...prev, {
                type: 'ai',
                content: `Rollback error: ${err.message}`
            }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <div className="app-container">
                <div className="app-panel chat">
                    <ChatPanel
                        onGenerate={handleGenerate}
                        onModify={handleModify}
                        messages={messages}
                        loading={loading}
                    />
                    <VersionHistory
                        versions={versions}
                        currentVersion={currentVersion}
                        onRollback={handleRollback}
                    />
                </div>

                <div className="app-panel code">
                    <CodeEditor code={code} />
                </div>

                <div className="app-panel preview">
                    <LivePreview code={code} />
                </div>
            </div>

            {error && (
                <div className="app-error-toast">
                    ⚠️ {error}
                </div>
            )}
        </div>
    );
}

export default App;
