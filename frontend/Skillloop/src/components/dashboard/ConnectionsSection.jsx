import React from 'react';
import { getId } from "./getId.js";

const ConnectionsSection = (props) => {
  const inputStyle =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-300';

  return (
    <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
      <h4 className="mb-4 text-lg font-semibold text-slate-900">
        My Connections
      </h4>

      {props.connections.length === 0 && (
        <p className="text-sm text-slate-500">
          No connections yet.
        </p>
      )}

      <ul className="space-y-4">
        {props.connections.map((connection) => {
          if (!props.user) return null;

          const currentUserId = getId(props.user);
          const senderId = getId(connection.sender);

          const otherUser =
            senderId === currentUserId
              ? connection.receiver
              : connection.sender;

          const isFormOpen =
            props.selectedConnectionId === connection._id;

          return (
            <li
              key={connection._id}
              className="rounded-xl border border-slate-200 p-5"
            >
              <h5 className="text-lg font-semibold text-slate-900">
                {otherUser?.name}
              </h5>

              <p className="mt-1 text-sm text-slate-600">
                {otherUser?.bio}
              </p>

              <button
                type="button"
                className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white enabled:hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                onClick={() =>
                  props.setSelectedConnectionId((prev) =>
                    prev === connection._id ? null : connection._id
                  )
                }
              >
                {isFormOpen ? 'Close Form' : 'Propose Meeting'}
              </button>

              {isFormOpen && (
                <div className="mt-4 space-y-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                  <h6 className="font-semibold text-indigo-900">
                    Meeting Details
                  </h6>

                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex flex-1 flex-col gap-2">
                      <label
                        htmlFor="meetingDate"
                        className="text-sm font-medium text-slate-700"
                      >
                        Meeting Date
                      </label>

                      <input
                        id="meetingDate"
                        type="date"
                        className={inputStyle}
                        value={props.meetingDate}
                        onChange={(e) =>
                          props.setMeetingDate(e.target.value)
                        }
                      />
                    </div>

                    <div className="flex flex-1 flex-col gap-2">
                      <label
                        htmlFor="meetingTime"
                        className="text-sm font-medium text-slate-700"
                      >
                        Meeting Time
                      </label>

                      <input
                        id="meetingTime"
                        type="time"
                        className={inputStyle}
                        value={props.meetingTime}
                        onChange={(e) =>
                          props.setMeetingTime(e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="meetingLink"
                      className="text-sm font-medium text-slate-700"
                    >
                      Meeting Link
                    </label>

                    <input
                      id="meetingLink"
                      type="url"
                      className={inputStyle}
                      placeholder="Paste Google Meet / Zoom link"
                      value={
                        props.meetingLinks[connection._id] ??
                        connection.meetingLink ??
                        ''
                      }
                      onChange={(e) => {
                        const value = e.target.value;

                        props.setMeetingLinks((prevLinks) => ({
                          ...prevLinks,
                          [connection._id]: value
                        }));
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap justify-end gap-3">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300"
                      onClick={() =>
                        props.setSelectedConnectionId(null)
                      }
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                      onClick={() => props.proposeMeetingHandler()}
                    >
                      Send Invitation
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ConnectionsSection;