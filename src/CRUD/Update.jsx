import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { updateUser } from '../store/Slice/UserSlice';

function Update() {
  const { id } = useParams();
  const users = useSelector((state) => state.users);
  const existingUser = users.find(user => user.id === Number(id));
  const [uname, setName] = useState(existingUser?.name || '')
  const [uemail, setEmail] = useState(existingUser?.email || '')
  
  const dispatch = useDispatch();
const navigate = useNavigate();

  const handleUpdate = (event) => {
    event.preventDefault();
    dispatch(updateUser({
      id: Number(id),
      name: uname,
      email: uemail
    }))
    navigate('/')
  }

  return (
  
<div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

  <div className="flex min-h-[80vh] items-center justify-center">

    <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-md">

      {/* Heading */}
      <h2 className="mb-6 text-3xl font-bold text-white">
        Update User
      </h2>

      <form onSubmit={handleUpdate} className="space-y-5">

        {/* Name */}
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
            value={uname}
            onChange={e => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* Email */}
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
            value={uemail}
            onChange={e => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-500 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          Update User
        </button>

      </form>

    </div>

  </div>

</div>


  )

}

export default Update
