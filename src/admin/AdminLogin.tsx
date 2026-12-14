import { useState, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import logo from '../assets/FACS Buildings Corporate Logo.png';

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center">
          <img src={logo} alt="FACS Buildings Corporate Logo" />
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
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError('');
                }}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 pr-11 text-sm focus:border-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0B192C]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 inline-flex items-center px-3 text-slate-500 hover:text-[#0B192C]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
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
          This client-side login does not secure production
          data.
        </p>
      </section>
    </main>
  );
}
