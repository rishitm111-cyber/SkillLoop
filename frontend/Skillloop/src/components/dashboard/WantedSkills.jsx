import React from 'react';
import { getId } from './GetId.js';

const WantedSkills = (props) => {
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h4 className="mb-4 text-lg font-semibold text-slate-900">
        Skills I Want to Learn
      </h4>

      <ul className="flex flex-wrap gap-2">
        {props.skills
          .filter((skill) =>
            props.user?.skillsWanted?.some(
              (item) => getId(item) === getId(skill)
            )
          )
          .map((skill) => (
            <li
              key={skill._id}
              className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700"
            >
              {skill.name}

              <button
                type="button"
                aria-label={`Remove ${skill.name}`}
                onClick={() =>
                  props.removeWantedSkillHandler(skill._id)
                }
                className="rounded-full px-1 text-blue-600 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                ×
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default WantedSkills;