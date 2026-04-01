import React from 'react'

const SideBar = () => {
  return (
    <div>
      <div className="w-64 h-screen bg-slate-800 text-white p-4">

      {/* Logo */}
      <h1 className="text-xl font-bold mb-6">
        AdminKit <span className="bg-blue-500 text-xs px-2 py-1 rounded ml-1">PRO</span>
      </h1>

      {/* Profile */}
      <div className="flex items-center gap-3 mb-6">
        <img
          src="https://demo.adminkit.io/img/avatars/avatar.jpg"
          alt=""
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p className="font-semibold">Charles Hall</p>
          <p className="text-sm text-gray-400">Designer</p>
        </div>
      </div>

      {/* Section */}
      <p className="text-gray-400 text-sm mb-2">Pages</p>

      {/* Menu */}
      <ul className="space-y-2">

        <li className="bg-slate-700 p-2 rounded flex justify-between items-center cursor-pointer">
          <span>Dashboards</span>
          <span>⌄</span>
        </li>

        <li className="pl-4 text-gray-300 hover:text-white cursor-pointer">
          Analytics
        </li>

        <li className="pl-4 flex justify-between text-gray-300 hover:text-white cursor-pointer">
          <span>E-Commerce</span>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="pl-4 flex justify-between text-blue-400 cursor-pointer">
          <span>Crypto</span>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="mt-4 text-gray-400 text-sm">Pages</li>

        <li className="p-2 hover:bg-slate-700 rounded cursor-pointer">
          Profile
        </li>

        <li className="p-2 hover:bg-slate-700 rounded cursor-pointer">
          Invoice
        </li>

        <li className="p-2 flex justify-between hover:bg-slate-700 rounded cursor-pointer">
          <span>Tasks</span>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="p-2 flex justify-between hover:bg-slate-700 rounded cursor-pointer">
          <span>Calendar</span>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="p-2 hover:bg-slate-700 rounded cursor-pointer">
          Auth
        </li>

      </ul>
    </div>
    </div>
  )
}

export default SideBar
