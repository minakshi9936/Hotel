import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Rooms from '@/components/Rooms';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Topbar />
      <Navbar />
      <Hero />
      <Rooms />
      <Gallery />
      <About />
      <Footer />
    </main>
  );
}
