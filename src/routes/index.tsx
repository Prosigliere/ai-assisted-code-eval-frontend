import { createFileRoute } from '@tanstack/react-router';
import { useGetHello } from '../api/generated';

function Home() {
  const { data, error, isLoading } = useGetHello();

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>AI Assisted Code Eval</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>Error: {String(error)}</p>
      ) : (
        <p>{data?.data.message}</p>
      )}
    </div>
  );
}

export const Route = createFileRoute('/')({
  component: Home,
});
