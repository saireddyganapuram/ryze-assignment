import { useState } from 'react';
import './ChatPanel.css';

export default function ChatPanel({ onGenerate, onModify, messages, loading }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        if (messages.length === 0) {
            onGenerate(input);
        } else {
            onModify(input);
        }

        setInput('');
    };

    return (
        <div className="chat-panel">
            <div className="chat-header">
                <h2>AI UI Generator</h2>
                <p>Describe your UI in natural language</p>
            </div>

            <div className="chat-messages">
                {messages.length === 0 && (
                    <div className="chat-welcome">
                        <h3>👋 Welcome!</h3>
                        <p>Describe the UI you want to create and I'll generate it for you.</p>
                        <div className="chat-examples">
                            <p><strong>Examples:</strong></p>
                            <ul>
                                <li>"Create a dashboard with a navbar and two cards"</li>
                                <li>"Add a data table showing user information"</li>
                                <li>"Make it more minimal and add a sidebar"</li>
                            </ul>
                        </div>
                    </div>
                )}

                {messages.map((msg, index) => (
                    <div key={index} className={`chat-message ${msg.type}`}>
                        <div className="message-label">
                            {msg.type === 'user' ? '👤 You' : '🤖 AI'}
                        </div>
                        <div className="message-content">{msg.content}</div>
                        {msg.explanation && (
                            <div className="message-explanation">
                                <strong>Explanation:</strong> {msg.explanation}
                            </div>
                        )}
                    </div>
                ))}

                {loading && (
                    <div className="chat-message ai">
                        <div className="message-label">🤖 AI</div>
                        <div className="message-content loading">
                            <span className="loading-dot">●</span>
                            <span className="loading-dot">●</span>
                            <span className="loading-dot">●</span>
                        </div>
                    </div>
                )}
            </div>

            <form className="chat-input-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="chat-input"
                    placeholder="Describe your UI..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={loading}
                />
                <button
                    type="submit"
                    className="chat-submit"
                    disabled={loading || !input.trim()}
                >
                    {loading ? 'Generating...' : messages.length === 0 ? 'Generate' : 'Modify'}
                </button>
            </form>
        </div>
    );
}
