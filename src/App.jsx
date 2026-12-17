import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import PackagesAndBanner from './components/PackagesAndBanner';
import LocationHours from './components/LocationHours';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenBooking = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setBookingOpen(true);
  };

  return (
    <div>
      <Navbar onBook={handleOpenBooking} />
      <main>
        <Hero onBook={handleOpenBooking} />
        <ServicesSection onBook={handleOpenBooking} />
        <PackagesAndBanner onBook={handleOpenBooking} />
        <LocationHours onBook={handleOpenBooking} />
      </main>
      <Footer />
      <MobileActionBar onBook={handleOpenBooking} />
      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
