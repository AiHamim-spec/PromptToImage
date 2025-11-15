import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch('/api/health');
        const data = await response.json();
        setHealth(data);
      } catch (err) {
        setError('Failed to connect to server');
        console.error('Health check error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>PromptToImage</h1>
        <p>Full-stack TypeScript Application</p>

        <div className="health-check">
          <h2>Server Health Check</h2>
          {loading && <p>Checking server status...</p>}
          {error && <p className="error">{error}</p>}
          {health && (
            <div className="health-status">
              <p>
                Status:{' '}
                <span className={health.status === 'ok' ? 'success' : 'error'}>
                  {health.status}
                </span>
              </p>
              <p>Server Uptime: {Math.floor(health.uptime)}s</p>
              <p>
                Last Check: {new Date(health.timestamp).toLocaleTimeString()}
              </p>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
