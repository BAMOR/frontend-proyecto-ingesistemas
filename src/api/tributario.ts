import api from './axios';
import type { Impuesto, RegistroTributario, CreateRegistroTributario } from '../types';

export const getImpuestos = () => api.get<Impuesto[]>('/tributario/impuestos');
export const getRegistrosByDpi = (dpi: string) => api.get<RegistroTributario[]>(`/tributario/registros/${dpi}`);
export const createRegistro = (registro: CreateRegistroTributario) => api.post('/tributario/registros', registro);
export const updateEstado = (id: number, estado: string) => api.put(`/tributario/registros/${id}`, { estado });