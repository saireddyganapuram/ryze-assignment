import './Card.css';

export default function Card({ title, children }) {
    return (
        <div className="ui-card">
            {title && <div className="ui-card-header">{title}</div>}
            <div className="ui-card-content">
                {children}
            </div>
        </div>
    );
}
