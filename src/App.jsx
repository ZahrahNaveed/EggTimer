import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HomeScreen from './components/HomeScreen';
import SelectionScreen from './components/SelectionScreen';
import SoftEgg from './components/SoftEgg';
import MediumEgg from './components/MediumEgg';
import HardEgg from './components/HardEgg';
import ExtraHardEgg from './components/ExtraHardEgg';
import FinalScreen from './components/FinalScreen';

function App() {
  return (
    <div className="bg-maroon min-h-screen">
      <Router>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/selection" element={<SelectionScreen />} />
          <Route path="/soft-egg" element={<SoftEgg />} />
          <Route path="/medium-egg" element={<MediumEgg />} />
          <Route path="/hard-egg" element={<HardEgg />} />
          <Route path="/extra-hard-egg" element={<ExtraHardEgg />} />
          <Route path="/done" element={<FinalScreen />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
