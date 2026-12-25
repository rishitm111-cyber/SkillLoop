import React, { useState } from 'react';
import { getId } from './GetId.js';
import CreateSkillForm from './CreateSkillForm.jsx';




const AvailableSkills = (props) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSkills = props.skills.filter((skill) =>
    skill.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Section Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-xl font-bold text-slate-900">
            Available Skills
          </h4>

          <p className="mt-1 text-sm text-slate-500">
            Explore skills you can teach or learn.
          </p>
        </div>

        <button
          type="button"
          onClick={() => props.setShowSkillForm(!props.showSkillForm)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          {props.showSkillForm ? 'Close Form' : '+ Add Skill'}
        </button>
      </div>


      <div className="mt-4 flex flex-col gap-2">
  <label
    htmlFor="skillSearch"
    className="text-sm font-medium text-slate-700"
  >
    Search Skills
  </label>

  <input
    id="skillSearch"
    type="search"
    placeholder="Search by skill name..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="w-full rounded-lg border border-slate-300 px-4 py-2.5
      text-slate-900 placeholder:text-slate-400
      focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
  />
</div>


      {/* Create Skill Form */}

      <CreateSkillForm
        showSkillForm={props.showSkillForm}
        skillFormHandler={props.skillFormHandler}
        skillData={props.skillData}
        setSkillData={props.setSkillData}
      />

      {/* Skill Cards */}
      
      {filteredSkills.length === 0 && (
  <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
    No skills found.
  </p>
)}

      <div className="mt-6 space-y-4">
        {filteredSkills.map((skill) => {
          const alreadyOffered = props.user?.skillsOffered?.some(
            (item) => getId(item) === getId(skill)
          );

          const alreadyWanted = props.user?.skillsWanted?.some(
            (item) => getId(item) === getId(skill)
          );

          return (
            <div
              key={skill._id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition-shadow hover:shadow-md"
            >

              {/* Skill Name */}

              <h5 className="text-lg font-bold text-slate-900">
                {skill.name}
              </h5>

              {/* Description */}

              {skill.description && (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {skill.description}
                </p>
              )}

              {/* Skill Buttons */}

              <div className="mt-4 flex flex-wrap gap-3">

                <button
                  type="button"
                  disabled={alreadyOffered}
                  onClick={() => props.addOfferedSkillHandler(skill._id)}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-colors enabled:hover:bg-blue-100 disabled:cursor-not-allowed disabled:border-emerald-200 disabled:bg-emerald-50 disabled:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  {alreadyOffered ? '✓ Offered' : '+ Offer Skill'}
                </button>

                <button
                  type="button"
                  disabled={alreadyWanted}
                  onClick={() => props.addWantedSkillHandler(skill._id)}
                  className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-700 transition-colors enabled:hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-emerald-200 disabled:bg-emerald-50 disabled:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  {alreadyWanted ? '✓ Wanted' : '+ Learn Skill'}
                </button>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvailableSkills;