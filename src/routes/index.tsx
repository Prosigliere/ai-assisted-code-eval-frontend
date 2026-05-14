import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

interface HelloResponse {
  message: string;
}

function Home() {
  const [message, setMessage] = useState<string>('Loading...');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3000/hello')
      .then((res) => res.json() as Promise<HelloResponse>)
      .then((data) => setMessage(data.message))
      .catch((err) => setError(String(err)));
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>AI Assisted Code Eval</h1>
      {error ? (
        <p style={{ color: 'red' }}>Error: {error}</p>
      ) : (
        <p>{message}</p>
      )}
    </div>
  );
}

export const Route = createFileRoute('/')({
  component: Home,
});
