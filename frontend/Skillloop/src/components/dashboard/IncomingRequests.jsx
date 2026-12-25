import React from 'react';

const IncomingRequests = (props) => {
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <h4 className="mb-4 text-lg font-semibold text-slate-900">
        Your Pending Requests
      </h4>

      {props.inCommingRequests.length === 0 && (
        <p className="text-sm text-slate-500">
          No pending requests.
        </p>
      )}

      <ul className="space-y-4">
        {props.inCommingRequests.map((req) => (
          <li
            key={req._id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <h5 className="text-lg font-semibold text-slate-900">
              {req.sender?.name}
            </h5>

            <p className="mt-2 text-sm text-slate-600">
              {req.sender?.bio}
            </p>

            <div className="mt-4 flex flex-wrap justify-end gap-2">

              <button
                type="button"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                onClick={() => props.acceptRequestHandler(req._id)}
              >
                Accept
              </button>

              <button
                type="button"
                className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300"
                onClick={() => props.rejectRequestHandler(req._id)}
              >
                Reject
              </button>

            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IncomingRequests;