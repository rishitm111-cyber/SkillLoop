import React from 'react';

const MeetingInvitations = (props) => {
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <h4 className="mb-4 text-lg font-semibold text-slate-900">
        Meeting Invitations
      </h4>

      {props.meetingInvitations.length === 0 && (
        <p className="text-sm text-slate-500">
          No pending meeting invitations.
        </p>
      )}

      <div className="space-y-4">
        {props.meetingInvitations.map((i) => (
          <div
            key={i._id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >

            {/* Name and Avatar */}

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                {i.proposer?.name?.charAt(0).toUpperCase() || '?'}
              </div>

              <div>
                <h5 className="text-xl font-bold text-slate-900">
                  {i.proposer?.name}
                </h5>

                <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  Pending
                </span>
              </div>
            </div>

            {/* Meeting Details */}

            <div className="mt-4 flex flex-col gap-2 rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-800">
                  Date
                </span>
                {' · '}{i.date}
              </p>

              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-800">
                  Time
                </span>
                {' · '}{i.time}
              </p>
            </div>

            {/* Action Buttons */}

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                onClick={() => props.acceptMeetingHandler(i._id)}
              >
                Accept
              </button>

              <button
                type="button"
                className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300"
                onClick={() => props.rejectMeetingHandler(i._id)}
              >
                Decline
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default MeetingInvitations;