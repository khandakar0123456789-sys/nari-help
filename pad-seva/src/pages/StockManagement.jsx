import React from 'react';

function StockManagement() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-teal-700 mb-6 flex items-center gap-2">
          📊 স্টক ম্যানেজমেন্ট (প্যাড হিসাব)
        </h2>
        <div className="bg-teal-50 border border-teal-200 p-4 rounded-lg mb-6">
          <p className="text-teal-800 font-medium">বর্তমান মোট স্টক: ১২,৫০০ টি প্যাড</p>
        </div>
        
        {/* সিম্পল ফর্ম */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">নতুন ইনকামিং স্টক সংখ্যা</label>
            <input type="number" placeholder="উদা: ৫০০০" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">মন্তব্য / সোর্স</label>
            <input type="text" placeholder="উদা: প্রধান অফিস থেকে প্রাপ্ত" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
          </div>
          <button type="button" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700">
            স্টক আপডেট করুন
          </button>
        </form>
      </div>
    </div>
  );
}

export default StockManagement;