import React from 'react';

const Navbar = (props) => {
  const buttonStyle = (section) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors
     focus:outline-none focus:ring-2 focus:ring-blue-400 ${
      props.activeSection === section
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  const toggleSection = (section) => {
    props.setActiveSection((prev) =>
      prev === section ? 'dashboard' : section
    );
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 bg-slate-900 px-4 py-4 shadow-md sm:px-6">
      <h2 className="text-2xl font-bold tracking-tight text-white">
        Skill<span className="text-blue-400">Loop</span>
      </h2>

      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        <button
          type="button"
          className={buttonStyle('dashboard')}
          onClick={() => props.setActiveSection('dashboard')}
        >
          Dashboard
        </button>

        <button
          type="button"
          className={buttonStyle('profile')}
          onClick={() => toggleSection('profile')}
        >
          Profile
        </button>

        <button
          type="button"
          className={buttonStyle('skills')}
          onClick={() => toggleSection('skills')}
        >
          Skills
        </button>

        <button
          type="button"
          className={buttonStyle('matches')}
          onClick={() => toggleSection('matches')}
        >
          Matches
        </button>

        <button
          type="button"
          className={buttonStyle('requests')}
          onClick={() => toggleSection('requests')}
        >
          Requests
        </button>

        <button
          type="button"
          className={buttonStyle('connections')}
          onClick={() => toggleSection('connections')}
        >
          Connections
        </button>

        <button
          type="button"
          onClick={props.logoutFunc}
          className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-red-400 hover:bg-red-500/10 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;