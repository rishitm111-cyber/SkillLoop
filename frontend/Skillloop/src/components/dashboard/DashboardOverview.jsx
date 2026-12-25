import React from 'react';

const DashboardOverview = (props) => {
  const cardStyle =
    'w-full sm:flex-1 rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm cursor-pointer transition-all hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300';

  const headingStyle =
    'text-sm font-medium text-slate-600';

  const countStyle =
    'mt-2 text-3xl font-bold text-blue-700';

  const buttonStyle =
    'rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">

      {/* Overview Cards */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">

        <button
          type="button"
          className={cardStyle}
          onClick={() => props.setActiveSection('skills')}
        >
          <p className={headingStyle}>Available Skills</p>
          <p className={countStyle}>{props.skills.length}</p>
        </button>

        <button
          type="button"
          className={cardStyle}
          onClick={() => props.setActiveSection('matches')}
        >
          <p className={headingStyle}>Matches</p>
          <p className={countStyle}>{props.matches.length}</p>
        </button>

        <button
          type="button"
          className={cardStyle}
          onClick={() => props.setActiveSection('requests')}
        >
          <p className={headingStyle}>Pending Requests</p>
          <p className={countStyle}>
            {props.inCommingRequests.length}
          </p>
        </button>

        <button
          type="button"
          className={cardStyle}
          onClick={() => props.setActiveSection('connections')}
        >
          <p className={headingStyle}>Connections</p>
          <p className={countStyle}>
            {props.connections.length}
          </p>
        </button>

      </div>

      {/* Match Preview */}

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

        <h4 className="mb-4 text-lg font-semibold text-slate-900">
          Match Preview
        </h4>

        {props.matches.length === 0 ? (
          <p className="text-sm text-slate-500">
            No matches yet.
          </p>
        ) : (
          props.matches.slice(0, 3).map((match) => (
            <div
              key={match._id}
              className="mb-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <h5 className="font-semibold text-slate-900">
                {match.name}
              </h5>

              <p className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                {match.matchType}
              </p>

              {match.learningSkills?.length > 0 && (
                <p className="mt-2 text-sm text-slate-600">
                  You can learn: {match.learningSkills.join(', ')}
                </p>
              )}

              {match.teachingSkills?.length > 0 && (
                <p className="mt-1 text-sm text-slate-600">
                  You can teach: {match.teachingSkills.join(', ')}
                </p>
              )}
            </div>
          ))
        )}

        <button
          type="button"
          onClick={() => props.setActiveSection('matches')}
          className={`${buttonStyle} mt-4`}
        >
          View Matches
        </button>

      </div>

      {/* Pending Requests */}

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

        <h4 className="mb-4 text-lg font-semibold text-slate-900">
          Pending Requests
        </h4>

        {props.inCommingRequests.length === 0 ? (
          <p className="text-sm text-slate-500">
            No pending requests.
          </p>
        ) : (
          props.inCommingRequests.slice(0, 2).map((req) => (
            <div
              key={req._id}
              className="mb-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <h5 className="font-semibold text-slate-900">
                {req.sender?.name}
              </h5>

              <p className="mt-1 text-sm text-slate-600">
                {req.sender?.bio}
              </p>
            </div>
          ))
        )}

        <button
          type="button"
          onClick={() => props.setActiveSection('requests')}
          className={`${buttonStyle} mt-4`}
        >
          View Requests
        </button>

      </div>

    </div>
  );
};

export default DashboardOverview;