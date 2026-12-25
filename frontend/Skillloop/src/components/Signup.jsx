import React, { useState } from 'react';
import { API_BASE_URL } from '../apiConfig.js';

const Signup = (props) => {
const [name, setName] = useState('');
const [bio, setBio] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');
const [userType, setUserType] = useState('guest');

const [message, setMessage] = useState('');
const [loading, setLoading] = useState(false);

const handleSignup = async (e) => {
e.preventDefault();

setMessage('');
setLoading(true);
try {
  const response = await fetch(`${API_BASE_URL}/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name,
      bio,
      email,
      password,
      confirmPassword,
      userType,
    }),
    credentials: 'include',
  });
  const data = await response.json();
  if (!response.ok) {
    if (data.errors) {
      setMessage(
        data.errors.map((error) => error.msg).join(', ')
      );
    } else {
      setMessage(data.message || 'Signup failed');
    }
    return;
  }
  setMessage(data.message || 'Account created successfully!');
  props.onSignupSuccess();
  setName('');
  setBio('');
  setEmail('');
  setPassword('');
  setConfirmPassword('');
  setUserType('guest');
} catch (error) {
  console.error('Signup error:', error);
  setMessage('Unable to connect to server. Please try again.');
} finally {
  setLoading(false);
}

};

const inputStyle =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200';

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
  
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Skill<span className="text-blue-600">Loop</span>
        </h2>
  
        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          Create Account
        </h1>
  
        <p className="mt-2 text-sm text-slate-600">
          Join SkillLoop to learn, teach, and connect.
        </p>
  
        <form onSubmit={handleSignup} className="mt-6 space-y-4">
  
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium text-slate-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
            />
          </div>
  
          <div className="flex flex-col gap-2">
            <label htmlFor="bio" className="text-sm font-medium text-slate-700">
              Bio
            </label>
            <textarea
              id="bio"
              placeholder="Tell us about yourself"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className={`${inputStyle} min-h-24 resize-y`}
            />
          </div>
  
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
            />
          </div>
  
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputStyle}
            />
          </div>
  
          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputStyle}
            />
          </div>
  
          <div className="flex flex-col gap-2">
            <label htmlFor="userType" className="text-sm font-medium text-slate-700">
              Account Type
            </label>
            <select
              id="userType"
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className={inputStyle}
            >
              <option value="guest">Guest</option>
              <option value="host">Host</option>
            </select>
          </div>
  
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {loading ? 'Please wait...' : 'Sign Up'}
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
};

export default Signup;