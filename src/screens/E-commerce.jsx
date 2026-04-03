import React from 'react'

const Ecommerce = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">E-commerce Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <p>Orders</p>
          <h2 className="text-xl font-bold">1,245</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Revenue</p>
          <h2 className="text-xl font-bold">$89,000</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Customers</p>
          <h2 className="text-xl font-bold">3,200</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Products</p>
          <h2 className="text-xl font-bold">320</h2>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Recent Orders</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 text-left">
              <th>Product</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>iPhone 14</td>
              <td>$999</td>
              <td className="text-green-500">Delivered</td>
            </tr>

            <tr>
              <td>Shoes</td>
              <td>$120</td>
              <td className="text-yellow-500">Pending</td>
            </tr>

            <tr>
              <td>Watch</td>
              <td>$250</td>
              <td className="text-red-500">Cancelled</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Ecommerce;