import React from 'react'


const CreateSkillForm = (props) => {
  return (
    <div >
      {props.showSkillForm && (
        <div className='border-slate-300 border rounded-md p-5 mt-4 '>
<form onSubmit={props.skillFormHandler}>
          <div className='flex flex-col gap-2 pb-3'>
            <label htmlFor="skillName" className='text-sm font-medium'>Skill Name</label>

            <input
            className='border-slate-300 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300'
              id="skillName"
              type="text"
              required
              value={props.skillData.name}
              onChange={(e)   => {
                props.setSkillData({
                  ...props.skillData,
                  name: e.target.value
                });
              }}
            />
          </div>

          <div className='flex flex-col gap-2 pb-3'>
            <label htmlFor="skillDescription" className='text-sm font-medium'>Description</label>

            <textarea
              className='border-slate-300 border min-h-24 w-full resize-y rounded-md 
               px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300'
              id="skillDescription"
              value={props.skillData.description}
              onChange={(e) => {
                props.setSkillData({
                  ...props.skillData,
                  description: e.target.value
                });
              }}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">

          <button type="submit"        className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300">
            Save Skill
          </button>

            </div>
        
        </form>
          </div>
        
      )}


          
    </div>
  )
}

export default CreateSkillForm
