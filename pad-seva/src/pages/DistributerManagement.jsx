import React from 'react';

function DistributerManagement() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-teal-700 mb-6 flex items-center gap-2">
          🤝 ডিস্ট্রিবিউটর তালিকা
        </h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">নাম</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">এলাকা</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">রহিম শেখ</td>
                <td className="px-6 py-4 whitespace-nowrap">তুফানগঞ্জ</td>
                <td className="px-6 py-4 whitespace-nowrap text-green-600 font-semibold">সক্রিয়</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">করিম বিশ্বাস</td>
                <td className="px-6 py-4 whitespace-nowrap">কোচবিহার</td>
                <td className="px-6 py-4 whitespace-nowrap text-green-600 font-semibold">সক্রিয়</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DistributerManagement;