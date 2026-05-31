import { useEffect, useState } from 'react';
import type { Persona } from '../types';
import { getPersonas, createPersona, updatePersona, deletePersona } from '../api/personas';
import Loading from '../components/shared/Loading';
import Modal from '../components/shared/Modal';

const PersonasPage = () => {
    const [personas, setPersonas] = useState<Persona[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editando, setEditando] = useState<Persona | null>(null);
    const [form, setForm] = useState<Persona>({
        dpi: '', nombres: '', apellidos: '',
        fecha_nacimiento: '', genero: 'M',
        direccion: '', telefono: '', correo: ''
    });

    const cargarPersonas = async () => {
        setLoading(true);
        const res = await getPersonas();
        setPersonas(res.data);
        setLoading(false);
    };

    useEffect(() => { cargarPersonas(); }, []);

   const handleSubmit = async () => {
    try {
        if (editando) {
            const { dpi, created_at, updated_at, id, ...resto } = form as any;
            await updatePersona(editando.dpi, resto);
        } else {
            await createPersona(form);
        }
        setShowModal(false);
        setEditando(null);
        setForm({ dpi: '', nombres: '', apellidos: '', fecha_nacimiento: '', genero: 'M', direccion: '', telefono: '', correo: '' });
        cargarPersonas();
    } catch (error) {
        console.error('Error al guardar:', error);
        alert('Hubo un error al guardar');
    }
};

    const handleEditar = (persona: Persona) => {
        setEditando(persona);
        setForm(persona);
        setShowModal(true);
    };

    const handleEliminar = async (dpi: string) => {
        if (confirm('¿Estás seguro de eliminar esta persona?')) {
            await deletePersona(dpi);
            cargarPersonas();
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-blue-700">👥 Gestión de Personas</h1>
                <button
                    onClick={() => { setEditando(null); setShowModal(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    + Nueva Persona
                </button>
            </div>

            {loading ? <Loading /> : (
                <div className="bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-blue-50 text-blue-700">
                            <tr>
                                <th className="px-4 py-3 text-left">DPI</th>
                                <th className="px-4 py-3 text-left">Nombres</th>
                                <th className="px-4 py-3 text-left">Apellidos</th>
                                <th className="px-4 py-3 text-left">Género</th>
                                <th className="px-4 py-3 text-left">Teléfono</th>
                                <th className="px-4 py-3 text-left">Correo</th>
                                <th className="px-4 py-3 text-left">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {personas.length === 0 ? (
                                <tr><td colSpan={7} className="text-center py-6 text-gray-400">No hay personas registradas</td></tr>
                            ) : personas.map(p => (
                                <tr key={p.dpi} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-3 font-mono">{p.dpi}</td>
                                    <td className="px-4 py-3">{p.nombres}</td>
                                    <td className="px-4 py-3">{p.apellidos}</td>
                                    <td className="px-4 py-3">{p.genero === 'M' ? '👨 M' : '👩 F'}</td>
                                    <td className="px-4 py-3">{p.telefono}</td>
                                    <td className="px-4 py-3">{p.correo}</td>
                                    <td className="px-4 py-3 flex gap-2">
                                        <button onClick={() => handleEditar(p)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500">✏️</button>
                                        <button onClick={() => handleEliminar(p.dpi)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <Modal title={editando ? 'Editar Persona' : 'Nueva Persona'} onClose={() => setShowModal(false)}>
                    <div className="grid grid-cols-2 gap-3">
                        {!editando && (
                            <div className="col-span-2">
                                <label className="text-sm text-gray-600">DPI</label>
                                <input maxLength={13} value={form.dpi} onChange={e => setForm({...form, dpi: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" placeholder="1234567890101" />
                            </div>
                        )}
                        <div>
                            <label className="text-sm text-gray-600">Nombres</label>
                            <input value={form.nombres} onChange={e => setForm({...form, nombres: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Apellidos</label>
                            <input value={form.apellidos} onChange={e => setForm({...form, apellidos: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Fecha de Nacimiento</label>
                            <input type="date" value={form.fecha_nacimiento} onChange={e => setForm({...form, fecha_nacimiento: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Género</label>
                            <select value={form.genero} onChange={e => setForm({...form, genero: e.target.value as 'M' | 'F'})} className="w-full border rounded px-3 py-2 mt-1">
                                <option value="M">Masculino</option>
                                <option value="F">Femenino</option>
                            </select>
                        </div>
                        <div className="col-span-2">
                            <label className="text-sm text-gray-600">Dirección</label>
                            <input value={form.direccion} onChange={e => setForm({...form, direccion: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Teléfono</label>
                            <input value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Correo</label>
                            <input value={form.correo} onChange={e => setForm({...form, correo: e.target.value})} className="w-full border rounded px-3 py-2 mt-1" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-4">
                        <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded border hover:bg-gray-100">Cancelar</button>
                        <button onClick={handleSubmit} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Guardar</button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default PersonasPage;