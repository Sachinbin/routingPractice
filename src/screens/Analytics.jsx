import React from 'react'

const Analytics = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <p>Visitors</p>
          <h2 className="text-xl font-bold">14,320</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Conversions</p>
          <h2 className="text-xl font-bold">1,230</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Bounce Rate</p>
          <h2 className="text-xl font-bold">32%</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Session Time</p>
          <h2 className="text-xl font-bold">3m 45s</h2>
        </div>
      </div>

      {/* Charts */}
      <div className="bg-white p-5 rounded-xl shadow h-72 flex items-center justify-center text-gray-400">
        Analytics Chart Coming Soon...
      </div>
    </div>
  );
};

export default Analytics;