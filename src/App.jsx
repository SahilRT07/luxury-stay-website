
import { Route, Routes } from 'react-router-dom';

import Layout from './components/layout/Layout.jsx';
import { ROUTES } from './data/navigation.js';

import Home from './pages/Home.jsx';
import Rooms from './pages/Rooms.jsx';
import RoomDetails from './pages/RoomDetails.jsx';
import Dining from './pages/Dining.jsx';
import Amenities from './pages/Amenities.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import BookingInquiry from './pages/BookingInquiry.jsx';
import DesignSystem from './pages/DesignSystem.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path={ROUTES.rooms} element={<Rooms />} />
        <Route path={ROUTES.roomDetails} element={<RoomDetails />} />
        <Route path={ROUTES.dining} element={<Dining />} />
        <Route path={ROUTES.amenities} element={<Amenities />} />
        <Route path={ROUTES.gallery} element={<Gallery />} />
        <Route path={ROUTES.about} element={<About />} />
        <Route path={ROUTES.contact} element={<Contact />} />
        <Route path={ROUTES.booking} element={<BookingInquiry />} />
        <Route path={ROUTES.designSystem} element={<DesignSystem />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
