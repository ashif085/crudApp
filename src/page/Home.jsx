import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteUser } from '../store/Slice/UserSlice';


function Home() {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users)

    const handleDelete = (id) => {
        dispatch(deleteUser({ id: id }))
    }


    return (
        <div className="min-h-screen bg-linear-to-br
        from-slate-950 via-slate-900
         to-indigo-950 px-4 py-10">

            {/* Main Container */}
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-white">
                            CRUD App
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Manage your users easily
                        </p>
                    </div>

                    <Link
                        to="/crud/Create"
                        className="inline-flex w-fit items-center rounded-lg
         bg-indigo-600 px-5 py-3 font-semibold
          text-white shadow-lg transition
         hover:bg-indigo-500 hover:-translate-y-0.5"
                    >
                        Create +
                    </Link>
                </div>

                {/* Table Card */}
                <div className="overflow-hidden rounded-2xl border
     border-slate-700/60 bg-slate-900/70 shadow-2xl backdrop-blur-md">

                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm text-slate-300">

                            {/* Table Header */}
                            <thead className="bg-slate-800/80 text-xs uppercase tracking-wider text-slate-300">

                                <tr>
                                    <th className="px-6 py-4">
                                        ID
                                    </th>

                                    <th className="px-6 py-4">
                                        Name
                                    </th>

                                    <th className="px-6 py-4">
                                        Email
                                    </th>

                                    <th className="px-6 py-4 text-center">
                                        Action
                                    </th>
                                </tr>

                            </thead>

                            {/* Table Body */}
                            <tbody className="divide-y divide-slate-700/60">

                                {users.map((user) => (

                                    <tr
                                        key={user.id}
                                        className="transition hover:bg-slate-800/60"
                                    >

                                        <td className="px-6 py-4 font-medium text-white">
                                            {user.id}
                                        </td>

                                        <td className="px-6 py-4 font-semibold text-slate-100">
                                            {user.name}
                                        </td>

                                        <td className="px-6 py-4 text-slate-400">
                                            {user.email}
                                        </td>

                                        <td className="px-6 py-4">

                                            <div className="flex justify-center gap-3">

                                                {/* Edit Button */}
                                                <Link
                                                    to={`/crud/Update/${user.id}`}
                                                    className="rounded-lg bg-blue-600 px-5 py-2 font-medium
                                                    text-white transition hover:bg-blue-500 hover:-translate-y-0.5"
                                                >
                                                    Edit
                                                </Link>

                                                {/* Delete Button */}
                                                <button
                                                    onClick={() => handleDelete(user.id)}
                                                    className="rounded-lg bg-red-600 px-5 py-2 font-medium
                                                text-white transition hover:bg-red-500 hover:-translate-y-0.5"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Home;

