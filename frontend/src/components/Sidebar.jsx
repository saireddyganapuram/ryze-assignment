import './Sidebar.css';

export default function Sidebar({ items, title }) {
    return (
        <div className="ui-sidebar">
            {title && <div className="ui-sidebar-title">{title}</div>}
            <nav className="ui-sidebar-nav">
                {items.map((item, index) => (
                    <button
                        key={index}
                        className="ui-sidebar-item"
                        onClick={item.onClick}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>
        </div>
    );
}
