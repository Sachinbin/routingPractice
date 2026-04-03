import React, { useContext } from 'react'
import { NavLink, Outlet } from 'react-router'
import { TheamStore } from '../context/MyContext'

const Dashboard = () => {
  let { sideBar } = useContext(TheamStore)
  // console.log(sideBar)
  return (
    < div className='flex relative ' >
    {sideBar?"": <div className=''>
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
          <NavLink to={"/"}>Dashboard</NavLink>
          <span>⌄</span>
        </li>

        <li className="pl-4 text-gray-300 hover:text-white cursor-pointer">
          <NavLink to={"analytics"} className={({isActive})=>{isActive?"text-red-600":""}}>Analytics</NavLink>
          
        </li>

        <li className="pl-4 flex justify-between text-gray-300 hover:text-white cursor-pointer">
           <NavLink to={"ecommerce"} className={({isActive})=>{isActive?"text-red-600":""}}>E-commerce</NavLink>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="pl-4 flex justify-between text-blue-400 cursor-pointer">
           <NavLink to={"crypto"} className={({isActive})=>{isActive?"text-red-600":""}}>Crypto</NavLink>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="mt-4 text-gray-400 text-sm">Pages</li>

        <li className="p-2 hover:bg-slate-700 rounded cursor-pointer">
          <NavLink to={"profile"} className={({isActive})=>{isActive?"text-red-600":""}}>Profile</NavLink>
        </li>

        <li className="p-2 hover:bg-slate-700 rounded cursor-pointer">
         <NavLink to={"invoice"} className={({isActive})=>{isActive?"text-red-600":""}}>Invoice</NavLink>
        </li>

        <li className="p-2 flex justify-between hover:bg-slate-700 rounded cursor-pointer">
          <NavLink to={"task"} className={({isActive})=>{isActive?"text-red-600":""}}>Tasks</NavLink>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="p-2 flex justify-between hover:bg-slate-700 rounded cursor-pointer">
          <NavLink to={"calendar"} className={({isActive})=>{isActive?"text-red-600":""}}>Calender</NavLink>
          <span className="bg-blue-500 text-xs px-1 rounded">Pro</span>
        </li>

        <li className="p-2 hover:bg-slate-700 rounded cursor-pointer">
          <NavLink to={"auth"} className={({isActive})=>{isActive?"text-red-600":""}}>Auth</NavLink>
        </li>

      </ul>
      
    </div>
    </div>}
    <div className="bg-gray-100 min-h-screen p-6 flex-1">
     <div className='mb-7'>
       <Outlet/>
     </div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Crypto Dashboard</h1>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-gray-200 rounded">
            Invite a Friend
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded">
            New Project
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">

        {/* Card */}
        <div className="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <p className="text-gray-500">Total balance</p>
            <h2 className="text-lg font-semibold">$53,252 <span className="text-gray-400">2.30 BTC</span></h2>
            <span className="text-green-500 text-sm">+6.15% Since last week</span>
          </div>
          <div className="w-10 h-10 bg-blue-100 flex items-center justify-center rounded-full">
            $
          </div>
        </div>

        {/* Card */}
        <div className="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <p className="text-gray-500">USD/BTC</p>
            <h2 className="text-lg font-semibold">$23,077.05 <span className="text-gray-400">€22,617.47</span></h2>
            <p className="text-sm text-gray-500">Volume: 132,691 BTC</p>
          </div>
          <div className="w-10 h-10 bg-orange-400 text-white flex items-center justify-center rounded-full">
            ₿
          </div>
        </div>

        {/* Card */}
        <div className="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <p className="text-gray-500">LTC/BTC</p>
            <h2 className="text-lg font-semibold">0.00256 <span className="text-gray-400">$59.02</span></h2>
            <p className="text-sm text-gray-500">Volume: 31,268 BTC</p>
          </div>
          <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full">
            Ł
          </div>
        </div>

        {/* Card */}
        <div className="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <p className="text-gray-500">ETH/BTC</p>
            <h2 className="text-lg font-semibold">0.07334 <span className="text-gray-400">$1,691.76</span></h2>
            <p className="text-sm text-gray-500">Volume: 32,982 BTC</p>
          </div>
          <div className="w-10 h-10 bg-indigo-500 text-white flex items-center justify-center rounded-full">
            ♦
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-3 gap-4">

        {/* Chart Placeholder */}
        <div className="col-span-2 bg-white p-4 rounded shadow">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">LTC/BTC</h2>
            <div className="flex gap-2 text-sm">
              <button className="px-2 py-1 bg-gray-200 rounded">1m</button>
              <button className="px-2 py-1 bg-blue-500 text-white rounded">5m</button>
              <button className="px-2 py-1 bg-gray-200 rounded">30m</button>
              <button className="px-2 py-1 bg-gray-200 rounded">1h</button>
              <button className="px-2 py-1 bg-gray-200 rounded">1d</button>
            </div>
          </div>

          <div className="h-48 flex items-center justify-center text-gray-400">
            Chart Area
          </div>
        </div>

        {/* Table */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-4">Markets</h2>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500">
                <th className="text-left">Coin</th>
                <th>Price</th>
                <th>Volume</th>
                <th>Change</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t">
                <td>ETH</td>
                <td>0.02309756</td>
                <td>427.563</td>
                <td className="text-green-500">+1.91</td>
              </tr>

              <tr className="border-t">
                <td>XRP</td>
                <td>0.00002205</td>
                <td>132.691</td>
                <td className="text-green-500">+0.64</td>
              </tr>

              <tr className="border-t">
                <td>ETC</td>
                <td>0.00077779</td>
                <td>32.982</td>
                <td className="text-red-500">-6.71</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

    </div>
    </div >
  )
}

export default Dashboard
