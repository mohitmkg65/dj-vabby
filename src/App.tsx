/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stats from './components/Stats';
import VideoSection from './components/VideoSection';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative selection:bg-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <VideoSection />
        <Gallery />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
