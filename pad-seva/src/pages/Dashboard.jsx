import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const stats = [
    { title: "মোট স্টক (প্যাড)", value: "১২,৫০০", icon: "📦", color: "bg-blue-500" },
    { title: "চলতি মাসের বিতরণ", value: "৪,২০০", icon: "🚚", color: "bg-green-500" },
    { title: "মোট ডিস্ট্রিবিউটর", value: "২৮ জন", icon: "👥", color: "bg-purple-500" },
    { title: "বিলিংস (চলতি মাস)", value: "₹৮৪,০০০", icon: "💰", color: "bg-amber-500" },
  ];

  const menuItems = [
    { name: "স্টক ম্যানেজমেন্ট", path: "/stock", icon: "📊", desc: "নতুন স্টক যোগ এবং হিসাব রাখুন" },
    { name: "ডিস্ট্রিবিউটর তালিকা", path: "/distributers", icon: "🤝", desc: "ডিস্ট্রিবিউটরদের প্রোফাইল ও ডাটা" },
    { name: "বিল জেনারেশন", path: "/billing", icon: "🧾", desc: "নতুন ইনভয়েস এবং বিল তৈরি করুন" },
    { name: "টার্গেট সেটিং", path: "/targets", icon: "🎯", desc: "মাসিক লক্ষ্যমাত্রা নির্ধারণ করুন" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* হেডার সেকশন */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-teal-700 flex items-center gap-2">
            🌸 প্যাড-সেবা ড্যাশবোর্ড
          </h1>
          <div className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full border">
            পশ্চিমবঙ্গ জনস্বাস্থ্য কারিগরি দপ্তর (PHED)
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* ইনফো কার্ডস */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} text-white p-3 rounded-lg text-2xl shadow-md`}>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* অ্যাকশন মেনু গ্রিড */}
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
          🚀 কুইক অ্যাকশন মেনু
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item, index) => (
            <Link 
              key={index} 
              to={item.path}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-teal-500 hover:shadow-md transition-all duration-200 group flex items-start gap-4"
            >
              <div className="bg-teal-50 text-teal-600 p-4 rounded-xl text-3xl group-hover:bg-teal-600 group-hover:text-white transition-colors duration-200">
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-700 transition-colors duration-200">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                <span className="text-xs font-semibold text-teal-600 inline-flex items-center gap-1 mt-3 group-hover:underline">
                  প্রবেশ করুন →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;