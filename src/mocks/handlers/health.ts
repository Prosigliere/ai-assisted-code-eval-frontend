import { http, HttpResponse } from 'msw';
import { apiUrl } from '../config';

export const healthHandlers = [
  http.get(apiUrl('/hello'), () => {
    return HttpResponse.json({ message: 'Hello from ai-assisted-code-eval!' });
  }),
];
