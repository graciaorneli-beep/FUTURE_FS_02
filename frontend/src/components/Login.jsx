import { useState } from 'react';
import { login } from '../api/api';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login({ username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      onLogin(res.data.username);
    } catch (err) {
      setError('Identifiants invalides');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>⬡</div>
        <h2 style={styles.title}>LeadFlow CRM</h2>
        <p style={styles.subtitle}>Accès administrateur</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          {error && <p style={styles.error}>{error}</p>}
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
          <p style={styles.hint}>Demo: admin / crm2024</p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' },
  card: { background: '#fff', borderRadius: 12, padding: '2.5rem 2rem', width: 340, boxShadow: '0 4px 24px rgba(0,0,0,.08)', textAlign: 'center' },
  logo: { fontSize: 36, marginBottom: 12, color: '#185FA5' },
  title: { fontSize: 22, fontWeight: 600, marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#888', marginBottom: 24 },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  input: { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, outline: 'none' },
  button: { padding: '10px', borderRadius: 8, background: '#185FA5', color: '#fff', border: 'none', fontSize: 14, cursor: 'pointer', fontWeight: 600 },
  error: { color: '#e53e3e', fontSize: 13 },
  hint: { fontSize: 11, color: '#aaa', marginTop: 4 }
};