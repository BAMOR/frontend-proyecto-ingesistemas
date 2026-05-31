import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const links = [
        { path: '/', label: '🏠 Inicio' },
        { path: '/personas', label: '👥 Personas' },
        { path: '/tributario', label: '💰 Tributario' },
        { path: '/bancario', label: '🏦 Bancario' },
    ];

    return (
        <nav className="bg-blue-700 text-white shadow-lg">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                <h1 className="text-xl font-bold">🌐 Sistema de APIs</h1>
                <div className="flex gap-4">
                    {links.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`px-3 py-1 rounded transition ${
                                location.pathname === link.path
                                    ? 'bg-white text-blue-700 font-bold'
                                    : 'hover:bg-blue-600'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;