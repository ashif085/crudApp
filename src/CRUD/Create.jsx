import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../store/Slice/UserSlice';
import { useNavigate } from 'react-router-dom';


function Create() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
    dispatch(addUser({id: nextId, name, email}))
    navigate("/")
}

return (
 
<div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

  <div className="flex min-h-[80vh] items-center justify-center">

    <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-md">

      <h2 className="mb-6 text-3xl font-bold text-white">
        Add New User
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter name"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          Submit
        </button>

      </form>

    </div>

  </div>

</div>
)
}

export default Create
