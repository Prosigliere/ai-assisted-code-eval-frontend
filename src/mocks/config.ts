import { API_BASE_URL } from '@/lib/env';

export const API_BASE = API_BASE_URL;

export const apiUrl = (path: string) => `${API_BASE}${path}`;
