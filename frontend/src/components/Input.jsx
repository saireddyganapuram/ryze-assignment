import './Input.css';

export default function Input({ placeholder, value, onChange, type = 'text' }) {
    return (
        <div className="ui-input-wrapper">
            <input
                className="ui-input"
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    );
}
