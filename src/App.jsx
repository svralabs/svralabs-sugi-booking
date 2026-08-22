import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SearchResults from './pages/SearchResults.jsx'
import BookingDetails from './pages/BookingDetails.jsx'
import PromosDeals from './pages/PromosDeals.jsx'
import DataMaster from './pages/admin/DataMaster.jsx'
import Users from './pages/admin/Users.jsx'
import Services from './pages/admin/Services.jsx'
import Bookings from './pages/admin/Bookings.jsx'
import PromosAdmin from './pages/admin/PromosAdmin.jsx'
import Settings from './pages/admin/Settings.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchResults />} />
      <Route path="/booking-details" element={<BookingDetails />} />
      <Route path="/promos" element={<PromosDeals />} />
      <Route path="/admin/data-master" element={<DataMaster />} />
      <Route path="/admin/users" element={<Users />} />
      <Route path="/admin/services" element={<Services />} />
      <Route path="/admin/bookings" element={<Bookings />} />
      <Route path="/admin/promos" element={<PromosAdmin />} />
      <Route path="/admin/settings" element={<Settings />} />
    </Routes>
  )
}
