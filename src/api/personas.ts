import api from './axios';
import type { Persona } from '../types';

export const getPersonas = () => api.get<Persona[]>('/personas');
export const getPersonaByDpi = (dpi: string) => api.get<Persona>(`/personas/${dpi}`);
export const createPersona = (persona: Persona) => api.post<Persona>('/personas', persona);
export const updatePersona = (dpi: string, persona: Partial<Persona>) => api.put<Persona>(`/personas/${dpi}`, persona);
export const deletePersona = (dpi: string) => api.delete(`/personas/${dpi}`);