import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { ROUTES } from './data/navigation';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetails from './pages/RoomDetails';
import Dining from './pages/Dining';
import Amenities from './pages/Amenities';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import BookingInquiry from './pages/BookingInquiry';
import DesignSystem from './pages/DesignSystem';
import NotFound from './pages/NotFound';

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