import { useState, type FormEvent } from 'react';
import { LockKeyhole } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const configuredUsername = import.meta.env.VITE_ADMIN_USERNAME;
  const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD;
  const isConfigured = Boolean(configuredUsername && configuredPassword);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isConfigured) {
      setError('Admin login is not configured. Set credentials in .env.local.');
      return;
    }

    if (username !== configuredUsername || password !== configuredPassword) {
      setError('Incorrect username or password.');
      return;
    }

    setError('');
    onLogin();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16 flex items-center justify-center">
      <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#0B192C]/5 text-[#E63946]">
          <LockKeyhole size={22} />
        </div>
        <h1 className="text-center text-2xl font-bold text-[#0B192C]">
          Admin Login
        </h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          Sign in to manage the product catalog.
        </p>

        {/* {!isConfigured && (
          <p className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            Configure <code>VITE_ADMIN_USERNAME</code> and{' '}
            <code>VITE_ADMIN_PASSWORD</code> in <code>.env.local</code>, then
            restart the dev server.
          </p>
        )} */}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-sm font-semibold text-[#0B192C]"
            >
              Username
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setError('');
              }}
              className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0B192C]/15"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-[#0B192C]"
            >
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError('');
              }}
              className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0B192C]/15"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-[#E63946]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-[#0B192C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132d4e]"
          >
            Log In
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Demo access only. This client-side login does not secure production
          data.
        </p>
      </section>
    </main>
  );
}
