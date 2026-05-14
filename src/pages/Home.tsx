import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Agenda from '../components/Agenda';
import Media from '../components/Media';
import BlogSection from '../components/blog/BlogSection';
import Endorsements from '../components/Endorsements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Agenda />
        <Media />
        <BlogSection />
        <Endorsements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
