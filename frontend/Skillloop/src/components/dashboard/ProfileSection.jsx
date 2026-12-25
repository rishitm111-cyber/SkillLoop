import React from 'react';

const ProfileSection = (props) => {
  const inputStyle =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200';

  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h4 className="mb-5 text-lg font-semibold text-slate-900">
        My Profile
      </h4>

      {props.loading ? (
        <h3 className="text-lg font-medium text-slate-500">
          Loading Profile...
        </h3>
      ) : props.user ? (
        <>
          <div className="flex flex-wrap items-center gap-4">

            {/* Profile Avatar */}

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
              {props.user.name?.charAt(0).toUpperCase() || '?'}
            </div>

            {/* Profile Name */}

            <div>
              <h4 className="text-2xl font-bold tracking-tight text-slate-900">
                {props.user.name}
              </h4>

              <p className="mt-1 text-sm font-medium text-blue-700">
                SkillLoop Member
              </p>
            </div>
          </div>

          {/* Bio */}

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h5 className="mb-2 text-sm font-semibold text-slate-800">
              About Me
            </h5>

            <p className="text-sm leading-relaxed text-slate-600">
              {props.user.bio || 'No bio added yet.'}
            </p>
          </div>

          {/* Edit Profile */}

          <button
            type="button"
            onClick={props.beginEdit}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Edit Profile
          </button>
        </>
      ) : (
        <h3 className="text-lg font-medium text-slate-600">
          Unable to load profile
        </h3>
      )}

      {/* Edit Profile Form */}

      {props.editing && (
        <form
          onSubmit={props.handleSubmit}
          className="mt-6 space-y-4 rounded-xl border border-blue-100 bg-blue-50 p-5"
        >
          <h5 className="text-lg font-semibold text-slate-900">
            Edit Profile
          </h5>

          {/* Name */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-slate-700"
            >
              Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              required
              value={props.editData.name}
              onChange={(e) => {
                props.setEditData({
                  ...props.editData,
                  name: e.target.value,
                });
              }}
              className={inputStyle}
            />
          </div>

          {/* Bio */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="bio"
              className="text-sm font-medium text-slate-700"
            >
              Bio
            </label>

            <textarea
              id="bio"
              placeholder="Tell us about yourself"
              value={props.editData.bio}
              onChange={(e) => {
                props.setEditData({
                  ...props.editData,
                  bio: e.target.value,
                });
              }}
              className={`${inputStyle} min-h-24 resize-y`}
            />
          </div>

          {/* Email */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              required
              value={props.editData.email}
              onChange={(e) => {
                props.setEditData({
                  ...props.editData,
                  email: e.target.value,
                });
              }}
              className={inputStyle}
            />
          </div>

          {/* Form Buttons */}

          <div className="flex flex-wrap justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={() => props.setEditing(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              Save Changes
            </button>

          </div>
        </form>
      )}

    </div>
  );
};

export default ProfileSection;