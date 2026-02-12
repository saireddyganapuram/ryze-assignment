import React, { useState, useEffect } from 'react';
import * as Babel from '@babel/standalone';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import Table from '../components/Table';
import Modal from '../components/Modal';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Chart from '../components/Chart';
import './LivePreview.css';

export default function LivePreview({ code }) {
    const [error, setError] = useState(null);
    const [PreviewComponent, setPreviewComponent] = useState(null);

    useEffect(() => {
        if (!code) {
            setPreviewComponent(null);
            setError(null);
            return;
        }

        try {
            // Transform JSX to JavaScript using Babel
            const transformed = Babel.transform(code, {
                presets: ['react'],
                filename: 'generated.jsx'
            }).code;

            console.log('Transformed code:', transformed);

            // Create a function that returns the component
            // The transformed code is already valid JavaScript from Babel
            const componentCode = `
        return function GeneratedUI() {
          return ${transformed.trim().replace(/;$/, '')};
        }
      `;

            console.log('Component code:', componentCode);

            // Create the component function with React and all components in scope
            const createComponent = new Function(
                'React', 'Button', 'Card', 'Input', 'Table', 'Modal', 'Sidebar', 'Navbar', 'Chart',
                componentCode
            );

            // Call it with React and all the imported components
            const Component = createComponent(
                React, Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart
            );

            setPreviewComponent(() => Component);
            setError(null);
        } catch (err) {
            console.error('Preview Error:', err);
            setError(err.message);
            setPreviewComponent(null);
        }
    }, [code]);

    return (
        <div className="live-preview">
            <div className="preview-header">
                <h3>Live Preview</h3>
                <span className="preview-status">
                    {error ? '❌ Error' : code ? '✅ Rendered' : '⏳ Waiting'}
                </span>
            </div>

            <div className="preview-content">
                {error && (
                    <div className="preview-error">
                        <h4>Rendering Error</h4>
                        <p>{error}</p>
                    </div>
                )}

                {!error && !code && (
                    <div className="preview-empty">
                        <p>Preview will appear here</p>
                        <p className="preview-empty-hint">
                            Generate a UI to see it rendered live
                        </p>
                    </div>
                )}

                {!error && PreviewComponent && (
                    <div className="preview-render">
                        <ErrorBoundary>
                            <PreviewComponent />
                        </ErrorBoundary>
                    </div>
                )}
            </div>
        </div>
    );
}

// Error boundary component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Preview Render Error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="preview-error">
                    <h4>Component Error</h4>
                    <p>{this.state.error?.message || 'Unknown error'}</p>
                </div>
            );
        }

        return this.props.children;
    }
}
