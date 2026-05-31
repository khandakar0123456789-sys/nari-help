import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import StockManagement from './pages/StockManagement';
import DistributerManagement from './pages/DistributerManagement';
import BillGeneration from './pages/BillGeneration';
import TargetSetting from './pages/TargetSetting';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stock" element={<StockManagement />} />
          <Route path="/distributers" element={<DistributerManagement />} />
          <Route path="/billing" element={<BillGeneration />} />
          <Route path="/targets" element={<TargetSetting />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;