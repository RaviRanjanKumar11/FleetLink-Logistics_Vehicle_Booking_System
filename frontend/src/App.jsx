import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import AddVehicle from './pages/AddVehicle.jsx';
import SearchBook from './pages/SearchBook.jsx';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui', padding: 16 }}>
      <header style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <h2 style={{ marginRight: 'auto' }}>FleetLink</h2>
        <Link to="/add">Add Vehicle</Link>
        <Link to="/search">Search & Book</Link>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/search" />} />
        <Route path="/add" element={<AddVehicle />} />
        <Route path="/search" element={<SearchBook />} />
      </Routes>
    </div>
  );
}
