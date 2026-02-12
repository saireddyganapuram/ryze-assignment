import './Navbar.css';

export default function Navbar({ title, links }) {
    return (
        <nav className="ui-navbar">
            <div className="ui-navbar-title">{title}</div>
            <div className="ui-navbar-links">
                {links.map((link, index) => (
                    <a key={index} href={link.href} className="ui-navbar-link">
                        {link.label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
