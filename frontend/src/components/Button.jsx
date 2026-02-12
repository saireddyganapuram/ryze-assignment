import './Button.css';

export default function Button({ variant = 'primary', label, onClick }) {
    return (
        <button
            className={`ui-button ui-button-${variant}`}
            onClick={onClick}
        >
            {label}
        </button>
    );
}
