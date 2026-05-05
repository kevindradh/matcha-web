import Hero from '../components/Hero';
import About from '../components/About';
import MenuPreview from '../components/MenuPreview';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <MenuPreview />
      <Gallery />
      <Testimonials />
      <Contact />
      {/* Other sections will be added here */}
    </main>
  );
};

export default Home;
