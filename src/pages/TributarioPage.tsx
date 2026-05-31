import { useEffect, useState } from 'react';
import type { Impuesto, RegistroTributario } from '../types';
import { getImpuestos, getRegistrosByDpi, createRegistro, updateEstado } from '../api/tributario';
import Loading from '../components/shared/Loading';
import Modal from '../components/shared/Modal';

const TributarioPage = () => {
    const [impuestos, setImpuestos] = useState<Impuesto[]>([]);
    const [registros, setRegistros] = useState<RegistroTributario[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [dpiConsulta, setDpiConsulta] = useState('');
    const [dpiResultado, setDpiResultado] = useState('');
    const [form, setForm] = useState({
        dpi: '',
        impuesto_id: 0,
        monto_base: 0,
        fecha_registro: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        const cargarImpuestos = async () => {
            const res = await getImpuestos();
            setImpuestos(res.data);
        };
        cargarImpuestos();
    }, []);

    const handleConsultar = async () => {
        if (!dpiConsulta) return alert('Ingresa un DPI');
        setLoading(true);
        try {
            const res = await getRegistrosByDpi(dpiConsulta);
            setRegistros(res.data);
            setDpiResultado(dpiConsulta);
        } catch (error) {
            alert('Persona no encontrada');
            setRegistros([]);
        }
        setLoading(false);
    };

    const handleCrearRegistro = async () => {
        if (!form.dpi || !form.impuesto_id || !form.monto_base) return alert('Completa todos los campos');
        try {
            await createRegistro(form);
            setShowModal(false);
            setForm({ dpi: '', impuesto_id: 0, monto_base: 0, fecha_registro: new Date().toISOString().split('T')[0] });
            if (dpiResultado) handleConsultar();
        } catch (error) {
            alert('Error al crear registro');
        }
    };

    const handleCambiarEstado = async (id: number, estado: string) => {
        await updateEstado(id, estado);
        handleConsultar();
    };

    const estadoColor = (estado: string) => {
        if (estado === 'pagado') return 'bg-green-100 text-green-700';
        if (estado === 'anulado') return 'bg-red-100 text-red-700';
        return 'bg-yellow-100 text-yellow-700';
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-green-700">💰 Gestión Tributaria</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                    + Nuevo Registro
                </button>
            </div>

            {/* Consulta por DPI */}
            <div className="bg-white rounded-xl shadow p-4 mb-6 flex gap-3">
                <input
                    value={dpiConsulta}
                    onChange={e => setDpiConsulta(e.target.value)}
                    placeholder="Ingresa DPI para consultar registros..."
                    className="flex-1 border rounded px-3 py-2"
                    maxLength={13}
                />
                <button
                    onClick={handleConsultar}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Consultar
                </button>
            </div>

            {/* Impuestos disponibles */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                {impuestos.map(imp => (
                    <div key={imp.id} className="bg-white rounded-xl shadow p-4 border-l-4 border-green-500">
                        <h3 className="font-bold text-green-700">{imp.nombre}</h3>
                        <p className="text-gray-500 text-sm">{imp.descripcion}</p>
                        <p className="text-2xl font-bold text-green-600 mt-1">{imp.porcentaje}%</p>
                    </div>
                ))}
            </div>

            {/* Registros */}
            {loading ? <Loading /> : registros.length > 0 && (
                <div className="bg-white rounded-xl shadow overflow-x-auto">
                    <div className="px-4 py-3 border-b">
                        <h2 className="font-bold text-gray-700">Registros de DPI: {dpiResultado}</h2>
                    </div>
                    <table className="w-full text-sm">
                        <thead className="bg-green-50 text-green-700">
                            <tr>
                                <th className="px-4 py-3 text-left">Persona</th>
                                <th className="px-4 py-3 text-left">Impuesto</th>
                                <th className="px-4 py-3 text-left">Monto Base</th>
                                <th className="px-4 py-3 text-left">Monto Calculado</th>
                                <th className="px-4 py-3 text-left">Fecha</th>
                                <th className="px-4 py-3 text-left">Estado</th>
                                <th className="px-4 py-3 text-left">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registros.map(r => (
                                <tr key={r.id} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-3">{r.nombres} {r.apellidos}</td>
                                    <td className="px-4 py-3">{r.impuesto} ({r.porcentaje}%)</td>
                                    <td className="px-4 py-3">Q{Number(r.monto_base).toFixed(2)}</td>
                                    <td className="px-4 py-3 font-bold text-green-600">Q{Number(r.monto_calculado).toFixed(2)}</td>
                                    <td className="px-4 py-3">{r.fecha_registro?.split('T')[0]}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${estadoColor(r.estado)}`}>
                                            {r.estado}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <select
                                            value={r.estado}
                                            onChange={e => handleCambiarEstado(r.id!, e.target.value)}
                                            className="border rounded px-2 py-1 text-xs"
                                        >
                                            <option value="pendiente">Pendiente</option>
                                            <option value="pagado">Pagado</option>
                                            <option value="anulado">Anulado</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <Modal title="Nuevo Registro Tributario" onClose={() => setShowModal(false)}>
                    <div className="flex flex-col gap-3">
                        <div>
                            <label className="text-sm text-gray-600">DPI de la Persona</label>
                            <input
                                value={form.dpi}
                                onChange={e => setForm({...form, dpi: e.target.value})}
                                className="w-full border rounded px-3 py-2 mt-1"
                                placeholder="1234567890101"
                                maxLength={13}
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Tipo de Impuesto</label>
                            <select
                                value={form.impuesto_id}
                                onChange={e => setForm({...form, impuesto_id: Number(e.target.value)})}
                                className="w-full border rounded px-3 py-2 mt-1"
                            >
                                <option value={0}>Selecciona un impuesto</option>
                                {impuestos.map(imp => (
                                    <option key={imp.id} value={imp.id}>{imp.nombre} ({imp.porcentaje}%)</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Monto Base (Q)</label>
                            <input
                                type="number"
                                value={form.monto_base}
                                onChange={e => setForm({...form, monto_base: Number(e.target.value)})}
                                className="w-full border rounded px-3 py-2 mt-1"
                                placeholder="1000.00"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Fecha</label>
                            <input
                                type="date"
                                value={form.fecha_registro}
                                onChange={e => setForm({...form, fecha_registro: e.target.value})}
                                className="w-full border rounded px-3 py-2 mt-1"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                        <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded border hover:bg-gray-100">Cancelar</button>
                        <button onClick={handleCrearRegistro} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Guardar</button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default TributarioPage;