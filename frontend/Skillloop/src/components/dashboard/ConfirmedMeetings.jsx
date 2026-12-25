import React from 'react';

const ConfirmedMeetings = (props) => {
  return (
    <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
      <h4 className="mb-4 text-lg font-semibold text-slate-900">
        Confirmed Meetings
      </h4>

      {props.confirmedMeetings.length === 0 && (
        <p className="text-sm text-slate-500">
          No confirmed meetings yet.
        </p>
      )}

      {props.confirmedMeetings.map((meeting) => (
        <div
          key={meeting._id}
          className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
        >
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
            Confirmed
          </span>

          <div className="mt-3 flex flex-col gap-1">
            <p className="text-sm font-medium text-slate-700">
              Date: {meeting.date}
            </p>

            <p className="text-sm text-slate-600">
              Time: {meeting.time}
            </p>
          </div>

          <a
            href={meeting.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          >
            Join Meeting
          </a>
        </div>
      ))}
    </div>
  );
};

export default ConfirmedMeetings;