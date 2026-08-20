import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PromosManagementSugiAdmin2 from './pages/PromosManagementSugiAdmin2';
import PromosDealsSugiBooking from './pages/PromosDealsSugiBooking';
import BookingsManagementSugiAdmin from './pages/BookingsManagementSugiAdmin';
import AdminDataMasterSugiBooking from './pages/AdminDataMasterSugiBooking';
import ServicesManagementSugiAdmin from './pages/ServicesManagementSugiAdmin';
import SettingsSugiAdmin from './pages/SettingsSugiAdmin';
import UsersManagementSugiAdmin from './pages/UsersManagementSugiAdmin';
import SearchResultsSugiBooking from './pages/SearchResultsSugiBooking';
import BookingDetailsSugiBooking from './pages/BookingDetailsSugiBooking';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PromosManagementSugiAdmin2 />} />
<Route path='/promos-management-sugi-admin-2' element={<PromosManagementSugiAdmin2 />} />
<Route path='/promos-deals-sugi-booking' element={<PromosDealsSugiBooking />} />
<Route path='/bookings-management-sugi-admin' element={<BookingsManagementSugiAdmin />} />
<Route path='/admin-data-master-sugi-booking' element={<AdminDataMasterSugiBooking />} />
<Route path='/services-management-sugi-admin' element={<ServicesManagementSugiAdmin />} />
<Route path='/settings-sugi-admin' element={<SettingsSugiAdmin />} />
<Route path='/users-management-sugi-admin' element={<UsersManagementSugiAdmin />} />
<Route path='/search-results-sugi-booking' element={<SearchResultsSugiBooking />} />
<Route path='/booking-details-sugi-booking' element={<BookingDetailsSugiBooking />} />
        <Route path="*" element={<PromosManagementSugiAdmin2 />} />
      </Routes>
    </BrowserRouter>
  );
}
