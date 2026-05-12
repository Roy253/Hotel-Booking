import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import MyBookings from './pages/MyBookings'


const App = () => {

  const location = useLocation()

  const isOwnerPath = location.pathname.includes('/owner')

  return (

    <div className="font-sans bg-[#F8F8F8] min-h-screen">

      {/* Navbar */}
      {!isOwnerPath && <Navbar />}

      {/* Main */}
      <main className="min-h-screen">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/rooms"
            element={<AllRooms />}
          />

          <Route
            path="/rooms/:id"
            element={<RoomDetails />}
          />

          <Route
            path="/my-bookings"
            element={<MyBookings />}
          />

         

        </Routes>

      </main>

      {/* Footer */}
      {!isOwnerPath && <Footer />}

    </div>

  )
}

export default App