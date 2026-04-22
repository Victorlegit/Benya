/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import MarketStats from './components/MarketStats';
import Listings from './components/Listings';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      <main>
        <Hero />
        <Listings />
        <MarketStats />
        <Testimonials />
        <Process />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}


