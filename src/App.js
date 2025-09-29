import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

import MapView from './components/MapView';

import LandManagementUI from './components/LandUi';
import LandMap from './components/LandMap';
import LandDetails from './components/Landdetails';




function App() {
  const [activeAssetId, setActiveAssetId] = useState(null);
  return (
    <Router>
      <div className="flex">
       
        <div  
           className="flex-1">
          <Routes>
            
            <Route path="/map/districts" element={<MapView/>} />
           
            <Route path="/" element={<Navigate to="/land" replace />} />
           
             <Route path="/land" element={<LandManagementUI />} />
             <Route path="/landmap" element={<LandMap />} />
             <Route path="/landdetails" element={<LandDetails />} />
           
            
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;



