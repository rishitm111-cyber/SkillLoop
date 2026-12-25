import React from 'react';

const DashboardHeader = (props) => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Welcome back!{' '}
        <span className="text-blue-700">
          {props.user?.name}
        </span>
      </h1>

      <p className="mt-2 text-base text-slate-600">
        Manage your skills, discover matches, and connect with other learners.
      </p>
    </div>
  );
};

export default DashboardHeader;