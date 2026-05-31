import api from './axios';
import type { TipoCambio, Conversion, ConversionRequest } from '../types';

export const getTipoCambio = () => api.get<TipoCambio>('/bancario/tipo-cambio');
export const getHistorial = () => api.get<TipoCambio[]>('/bancario/historial');
export const createTipoCambio = (data: Omit<TipoCambio, 'id' | 'created_at'>) => api.post('/bancario/tipo-cambio', data);
export const convertir = (data: ConversionRequest) => api.post<Conversion>('/bancario/convertir', data);