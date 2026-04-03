import React from 'react'
const Crypto = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Crypto Dashboard</h1>

      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Balance</p>
          <h2 className="text-xl font-bold">$53,252</h2>
          <span className="text-green-500 text-sm">+6.15%</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">BTC</p>
          <h2 className="text-xl font-bold">$23,077</h2>
          <span className="text-gray-400 text-sm">Volume: 132k</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">ETH</p>
          <h2 className="text-xl font-bold">$1,691</h2>
          <span className="text-gray-400 text-sm">Volume: 32k</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">LTC</p>
          <h2 className="text-xl font-bold">$59</h2>
          <span className="text-gray-400 text-sm">Volume: 31k</span>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-xl shadow h-64">
          <h2 className="font-semibold mb-3">Market Trend</h2>
          <div className="h-full flex items-center justify-center text-gray-400">
            Chart Coming Soon...
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Markets</h2>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th>Coin</th>
                <th>Price</th>
                <th>Change</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>BTC</td>
                <td>$23,077</td>
                <td className="text-green-500">+1.9%</td>
              </tr>
              <tr>
                <td>ETH</td>
                <td>$1,691</td>
                <td className="text-green-500">+2.3%</td>
              </tr>
              <tr>
                <td>LTC</td>
                <td>$59</td>
                <td className="text-red-500">-0.8%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Crypto;
