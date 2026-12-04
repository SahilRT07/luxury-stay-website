import Hero from '../components/home/Hero';
import BookingBar from '../components/home/BookingBar';
import Welcome from '../components/home/Welcome';
import FeaturedRooms from '../components/home/FeaturedRooms';
import AmenitiesPreview from '../components/home/AmenitiesPreview';
import DiningPreview from '../components/home/DiningPreview';
import GalleryPreview from '../components/home/GalleryPreview';
import Testimonials from "../components/home/Testimonials.jsx";
import Offers from '../components/home/Offers';
import ContactLocation from '../components/home/ContactLocation';

export default function Home() {
  return (
    <>
      <Hero>
        <BookingBar />
      </Hero>
      <Welcome />
      <FeaturedRooms />
      <AmenitiesPreview />
      <DiningPreview />
      <GalleryPreview />
      <Testimonials />
      <Offers />
      <ContactLocation />
    </>
  );
}