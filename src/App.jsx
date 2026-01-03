import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import VirtualTour from './pages/VirtualTour';
import ArtworkDetail from './pages/ArtworkDetail';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Exhibitions from './pages/Exhibitions';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="virtual-tour" element={<VirtualTour />} />
          <Route path="artwork/:id" element={<ArtworkDetail />} />
          <Route path="exhibitions" element={<Exhibitions />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="login" element={<Login />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
