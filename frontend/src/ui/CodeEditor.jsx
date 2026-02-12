import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './CodeEditor.css';

export default function CodeEditor({ code }) {
    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        alert('Code copied to clipboard!');
    };

    return (
        <div className="code-editor">
            <div className="code-header">
                <h3>Generated Code</h3>
                <button className="code-copy-btn" onClick={copyToClipboard}>
                    📋 Copy
                </button>
            </div>

            <div className="code-content">
                {code ? (
                    <SyntaxHighlighter
                        language="jsx"
                        style={vscDarkPlus}
                        showLineNumbers
                        customStyle={{
                            margin: 0,
                            borderRadius: 0,
                            fontSize: '13px'
                        }}
                    >
                        {code}
                    </SyntaxHighlighter>
                ) : (
                    <div className="code-empty">
                        <p>No code generated yet</p>
                        <p className="code-empty-hint">
                            Use the chat panel to describe your UI
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
