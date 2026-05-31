import { useEffect, useState } from 'react';
import type{ TipoCambio, ConversionRequest } from '../types';
import { getTipoCambio, getHistorial, createTipoCambio, convertir } from '../api/bancario';
import Loading from '../components/shared/Loading';
import Modal from '../components/shared/Modal';

const BancarioPage = () => {
    const [tipoCambio, setTipoCambio] = useState<TipoCambio | null>(null);
    const [historial, setHistorial] = useState<TipoCambio[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [conversion, setConversion] = useState<ConversionRequest>({ monto: 0, de: 'USD' });
    const [resultadoConversion, setResultadoConversion] = useState<string | null>(null);
    const [formTipoCambio, setFormTipoCambio] = useState({
        fecha: new Date().toISOString().split('T')[0],
        quetzales_por_dolar: 0,
        fuente: 'Banguat'
    });

    const cargarDatos = async () => {
        setLoading(true);
        try {
            const [tc, hist] = await Promise.all([getTipoCambio(), getHistorial()]);
            setTipoCambio(tc.data);
            setHistorial(hist.data);
        } catch (error) {
            console.error(error);
        }
        setLoading(false);
    };

    useEffect(() => { cargarDatos(); }, []);

    const handleConvertir = async () => {
        if (!conversion.monto) return alert('Ingresa un monto');
        try {
            const res = await convertir(conversion);
            setResultadoConversion(
                `${conversion.monto} ${conversion.de} = ${res.data.resultado} ${res.data.a}`
            );
        } catch (error) {
            alert('Error al convertir');
        }
    };

    const handleGuardarTipoCambio = async () => {
        if (!formTipoCambio.quetzales_por_dolar) return alert('Ingresa el tipo de cambio');
        try {
            await createTipoCambio(formTipoCambio);
            setShowModal(false);
            cargarDatos();
        } catch (error) {
            alert('Error al guardar');
        }
    };

    if (loading) return <Loading />;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-yellow-700">🏦 Acceso Bancario</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
                >
                    + Actualizar Tipo de Cambio
                </button>
            </div>

            {/* Tipo de cambio actual */}
            {tipoCambio && (
                <div className="bg-white rounded-xl shadow p-6 mb-6 border-l-4 border-yellow-500">
                    <p className="text-gray-500 text-sm mb-1">Tipo de cambio actual</p>
                    <p className="text-5xl font-bold text-yellow-600">Q{Number(tipoCambio.quetzales_por_dolar).toFixed(4)}</p>
                    <p className="text-gray-400 text-sm mt-2">por 1 USD — Fuente: {tipoCambio.fuente} — {tipoCambio.fecha?.split('T')[0]}</p>
                </div>
            )}

            {/* Conversor */}
            <div className="bg-white rounded-xl shadow p-6 mb-6">
                <h2 className="font-bold text-gray-700 mb-4">💱 Conversor de Moneda</h2>
                <div className="flex gap-3 items-end">
                    <div className="flex-1">
                        <label className="text-sm text-gray-600">Monto</label>
                        <input
                            type="number"
                            value={conversion.monto}
                            onChange={e => setConversion({...conversion, monto: Number(e.target.value)})}
                            className="w-full border rounded px-3 py-2 mt-1"
                            placeholder="100.00"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">De</label>
                        <select
                            value={conversion.de}
                            onChange={e => setConversion({...conversion, de: e.target.value as 'GTQ' | 'USD'})}
                            className="w-full border rounded px-3 py-2 mt-1"
                        >
                            <option value="USD">USD 🇺🇸</option>
                            <option value="GTQ">GTQ 🇬🇹</option>
                        </select>
                    </div>
                    <button
                        onClick={handleConvertir}
                        className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                    >
                        Convertir
                    </button>
                </div>
                {resultadoConversion && (
                    <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <p className="text-xl font-bold text-yellow-700 text-center">{resultadoConversion}</p>
                    </div>
                )}
            </div>

            {/* Historial */}
            <div className="bg-white rounded-xl shadow overflow-x-auto">
                <div className="px-4 py-3 border-b">
                    <h2 className="font-bold text-gray-700">📋 Historial de Tipos de Cambio</h2>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-yellow-50 text-yellow-700">
                        <tr>
                            <th className="px-4 py-3 text-left">Fecha</th>
                            <th className="px-4 py-3 text-left">Quetzales por Dólar</th>
                            <th className="px-4 py-3 text-left">Fuente</th>
                        </tr>
                    </thead>
                    <tbody>
                        {historial.map(h => (
                            <tr key={h.id} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-3">{h.fecha?.split('T')[0]}</td>
                                <td className="px-4 py-3 font-bold text-yellow-600">Q{Number(h.quetzales_por_dolar).toFixed(4)}</td>
                                <td className="px-4 py-3">{h.fuente}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <Modal title="Actualizar Tipo de Cambio" onClose={() => setShowModal(false)}>
                    <div className="flex flex-col gap-3">
                        <div>
                            <label className="text-sm text-gray-600">Fecha</label>
                            <input
                                type="date"
                                value={formTipoCambio.fecha}
                                onChange={e => setFormTipoCambio({...formTipoCambio, fecha: e.target.value})}
                                className="w-full border rounded px-3 py-2 mt-1"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Quetzales por Dólar</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={formTipoCambio.quetzales_por_dolar}
                                onChange={e => setFormTipoCambio({...formTipoCambio, quetzales_por_dolar: Number(e.target.value)})}
                                className="w-full border rounded px-3 py-2 mt-1"
                                placeholder="7.7500"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Fuente</label>
                            <input
                                value={formTipoCambio.fuente}
                                onChange={e => setFormTipoCambio({...formTipoCambio, fuente: e.target.value})}
                                className="w-full border rounded px-3 py-2 mt-1"
                                placeholder="Banguat"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                        <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded border hover:bg-gray-100">Cancelar</button>
                        <button onClick={handleGuardarTipoCambio} className="px-4 py-2 rounded bg-yellow-500 text-white hover:bg-yellow-600">Guardar</button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default BancarioPage;