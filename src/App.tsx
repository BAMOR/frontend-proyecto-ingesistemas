import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/shared/Navbar';



import PersonasPage from './pages/PersonasPage';
import TributarioPage from './pages/TributarioPage';
import BancarioPage from './pages/BancarioPage';


const Home = () => (
    <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-4">🌐 Sistema de Gestión de APIs</h1>
        <p className="text-center text-gray-500 mb-10">Proyecto Final — Ingeniería de Software</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="/personas" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition border-l-4 border-blue-500">
                <h2 className="text-xl font-bold text-blue-700 mb-2">👥 Personas</h2>
                <p className="text-gray-500">Gestión de registro de personas, CRUD completo con DPI.</p>
            </a>
            <a href="/tributario" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition border-l-4 border-green-500">
                <h2 className="text-xl font-bold text-green-700 mb-2">💰 Tributario</h2>
                <p className="text-gray-500">Cálculos tributarios, IVA e ISR por persona.</p>
            </a>
            <a href="/bancario" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition border-l-4 border-yellow-500">
                <h2 className="text-xl font-bold text-yellow-700 mb-2">🏦 Bancario</h2>
                <p className="text-gray-500">Tipo de cambio del dólar y conversión de moneda.</p>
            </a>
        </div>
    </div>
);

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-gray-100">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/personas" element={<PersonasPage />} />
                    <Route path="/tributario" element={<TributarioPage />} />
                    <Route path="/bancario" element={<BancarioPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;