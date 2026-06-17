// App.js - Only routing setup. All components are in their own files.

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import "./App.css";

// React.lazy() - Patients and Doctors load ONLY when user navigates there
const Patients = lazy(() => import("./pages/Patients"));
const Doctors  = lazy(() => import("./pages/Doctors"));

function LoadingSpinner() {
  return (
    <div className="spinner-wrapper">
      <div className="spinner" />
      <span className="spinner-text">Loading...</span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        {/* Suspense shows spinner while lazy page is loading */}
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/"         element={<Dashboard />} />
            <Route path="/patients" element={<Patients />}  />
            <Route path="/doctors"  element={<Doctors />}   />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}
