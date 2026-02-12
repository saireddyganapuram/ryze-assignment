import './VersionHistory.css';

export default function VersionHistory({ versions, currentVersion, onRollback }) {
    if (!versions || versions.length === 0) {
        return null;
    }

    return (
        <div className="version-history">
            <h4>Version History</h4>
            <div className="version-list">
                {versions.map((version, index) => (
                    <div
                        key={version.id}
                        className={`version-item ${index === currentVersion ? 'active' : ''}`}
                    >
                        <div className="version-info">
                            <span className="version-number">v{index + 1}</span>
                            <span className="version-time">
                                {new Date(version.timestamp).toLocaleTimeString()}
                            </span>
                        </div>
                        <div className="version-intent">{version.intent}</div>
                        {index !== currentVersion && (
                            <button
                                className="version-rollback"
                                onClick={() => onRollback(version.id)}
                            >
                                Rollback
                            </button>
                        )}
                        {index === currentVersion && (
                            <span className="version-current">Current</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
