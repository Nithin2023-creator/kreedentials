import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { Science } from '../components/sections/Science';
import { Features } from '../components/sections/Features';
import { Protocol } from '../components/sections/Protocol';
import { Metrics } from '../components/sections/Metrics';
import { Instructors } from '../components/sections/Instructors';
import { Testimonials } from '../components/sections/Testimonials';
import { ProgramsDeck } from '../components/sections/ProgramsDeck';
import { CallToAction } from '../components/sections/CallToAction';
import { SmoothScroll } from '../components/layout/SmoothScroll';

export function Home() {
  return (
    <SmoothScroll>
      <div className="bg-dark-950 min-h-screen text-white font-sans selection:bg-primary-500 selection:text-dark-950 relative z-0">
        {/* Global Scrolling Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid"></div>

        {/* Main Content */}
        <div className="relative flex flex-col min-h-screen">
          <Header />
          
          <main className="flex-grow">
            <Hero />
            <Science />
            <Features />
            <Protocol />
            <Metrics />
            <Instructors />
            <Testimonials />
            <ProgramsDeck />
            <CallToAction />
          </main>

          <Footer />
        </div>
      </div>
    </SmoothScroll>
  );
}
