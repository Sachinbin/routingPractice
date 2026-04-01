import React from 'react'

const Dashboard = () => {
  return (
    <div>
      <div className="bg-gray-100 min-h-screen p-6">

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
    </div>
  )
}

export default Dashboard
