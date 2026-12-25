import { API_BASE_URL } from './apiConfig.js';
import React, { useState, useEffect } from 'react';
import Dashboard from './components/dashboard/Dashboard';
import Login from './components/Login';
import Signup from './components/Signup';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleSignupSuccess = () => {
    setIsSignup(false);
  };

  const handleLogoutSuccess = () => {
    setIsLoggedIn(false);
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/profile`, {
          method: 'GET',
          credentials: 'include'
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Login first');
        }

        setIsLoggedIn(true);
      } catch (error) {
        console.log('Login first', error.message);
        setIsLoggedIn(false);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {authLoading ? (
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-lg font-medium text-slate-600">
            Checking session...
          </p>
        </div>
      ) : isLoggedIn ? (
        <Dashboard onLogoutSuccess={handleLogoutSuccess} />
      ) : (
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
          {isSignup ? (
            <Signup onSignupSuccess={handleSignupSuccess} />
          ) : (
            <Login onLoginSuccess={handleLoginSuccess} />
          )}

          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
            className="mt-2 rounded-lg px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {isSignup
              ? 'Already have an account? Login'
              : 'New here? Sign up'}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;