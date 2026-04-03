import React from 'react'

const Invoice = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Invoice</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Invoice #1023</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 text-left">
              <th>Item</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Website Design</td>
              <td>$500</td>
            </tr>
            <tr>
              <td>Hosting</td>
              <td>$100</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-4 text-right font-bold">
          Total: $600
        </div>
      </div>
    </div>
  );
};

export default Invoice;