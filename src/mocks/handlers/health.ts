import { http, HttpResponse } from 'msw';

export const healthHandlers = [
  http.get('/hello', () => {
    return HttpResponse.json({ message: 'Hello from ai-assisted-code-eval!' });
  }),
];
