import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/public/Landing";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import CourtsList from "./pages/public/CourtsList";
import CourtDetail from "./pages/public/CourtDetail";
import Dashboard from "./pages/Private/Dashboard";
import MyReservations from "./pages/Private/MyReservations";
import CreateCourt from "./pages/Private/CreateCourt";
import EditCourt from "./pages/Private/EditCourt";
import ReservationForm from "./pages/Private/ReservationForm";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courts" element={<CourtsList />} />
          <Route path="/court/:id" element={<CourtDetail />} />

          {/* Private */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-reservations" element={<MyReservations />} />
            <Route path="/create-court" element={<CreateCourt />} />
            <Route path="/edit-court/:id" element={<EditCourt />} />
            <Route path="/reserve" element={<ReservationForm />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
