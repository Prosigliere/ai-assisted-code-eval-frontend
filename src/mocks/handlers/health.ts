import { http, HttpResponse } from 'msw';
import { apiUrl } from '../config';

export const healthHandlers = [
  http.get(apiUrl('/health'), () => {
    return HttpResponse.json({ status: 'ok' });
  }),
];
