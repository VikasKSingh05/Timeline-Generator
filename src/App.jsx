import React from 'react';
import Timeline from './pages/Timeline.jsx';
import Home from './pages/Home.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CustomTimeline from './pages/CustomTimeline.jsx';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/customtimeline" element={<CustomTimeline />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;