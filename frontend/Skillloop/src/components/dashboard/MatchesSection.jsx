import React from 'react';
import { getId } from "./getId.js";

const MatchesSection = (props) => {
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <h4 className="mb-4 text-lg font-semibold text-slate-900">
        Your Matches
      </h4>

      <ul className="space-y-4">
        {props.matches.length === 0 ? (
          <li className="text-sm text-slate-500">
            No matches yet.
          </li>
        ) : (
          props.matches.map((match) => {
            const requestSent = props.sentRequests.includes(getId(match));

            const isConnected = props.connections.some((connection) => {
              const senderId = getId(connection.sender);
              const receiverId = getId(connection.receiver);
              const currentUserId = getId(props.user);
              const matchId = getId(match);

              return (
                (senderId === currentUserId && receiverId === matchId) ||
                (senderId === matchId && receiverId === currentUserId)
              );
            });

            return (
              <li
                key={match._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >

                {/* Profile Name and Avatar */}

                <div className="flex flex-wrap items-center gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                    {match.name?.charAt(0).toUpperCase() || '?'}
                  </div>

                  <div>
                    <h5 className="text-xl font-bold text-slate-900">
                      {match.name}
                    </h5>

                    <p className="mt-1 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                      {match.matchType === 'Mutual Exchange'
                        ? '🤝 Mutual Exchange'
                        : match.matchType === 'Learning Match'
                          ? '📚 Learning Match'
                          : '🎓 Teaching Match'}
                    </p>
                  </div>

                </div>

                {/* Bio */}

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {match.bio}
                </p>

                {/* Matching Skills */}

                <div className="mt-4 flex flex-col gap-2 rounded-lg bg-slate-50 p-3">

                  {match.learningSkills?.length > 0 && (
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold text-blue-700">
                        📚 You can learn
                      </span>
                      {' '}· {match.learningSkills.join(', ')}
                    </p>
                  )}

                  {match.teachingSkills?.length > 0 && (
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold text-emerald-700">
                        🎓 You can teach
                      </span>
                      {' '}· {match.teachingSkills.join(', ')}
                    </p>
                  )}

                </div>

                {/* Request Button */}

                <div className="mt-4 flex justify-end">

                  <button
                    type="button"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    disabled={requestSent || isConnected}
                    onClick={() =>
                      props.sendConnectionRequestHandler(match._id)
                    }
                  >
                    {isConnected
                      ? 'Connected'
                      : requestSent
                        ? 'Request Sent'
                        : 'Send Request'}
                  </button>

                </div>

              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default MatchesSection;