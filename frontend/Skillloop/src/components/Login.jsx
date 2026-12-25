import React from 'react'
import { useState } from 'react';
import { API_BASE_URL } from '../apiConfig.js';

const Login = (props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin= async(e)=>{
e.preventDefault();
setMessage('');
setLoading(true);


try {
  // fetch and response handling
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email:email,
      password:password
    }),
    credentials: 'include',
  });
  
  const data=await response.json();
  
  if (!response.ok) {
    setMessage(data.message || 'Login failed');
   return;
  }
  
  setMessage(data.message || 'Login successful');
  props.onLoginSuccess();

} catch (error) {
  console.error('Login error:', error);
  setMessage('Unable to connect to server.');
} 
finally {
  setLoading(false);
}
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
  
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
  
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Skill<span className="text-blue-600">Loop</span>
          </h2>
  
          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            Welcome back
          </h1>
  
          <p className="mt-2 text-sm text-slate-600">
            Log in to continue your learning journey.
          </p>
        </div>
  
        <form onSubmit={handleLogin} className="space-y-5">
  
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email
            </label>
  
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
  
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              Password
            </label>
  
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
  
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {loading ? 'Please wait...' : 'Login'}
          </button>
  
        </form>
  
        {message && (
          <p className="mt-4 rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
            {message}
          </p>
        )}
  
      </div>
    </div>
  );
}

export default Login
