import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { About } from '@/components/About';
import { Stats } from '@/components/Stats';
import { Steps } from '@/components/Steps';
import { Testimonials } from '@/components/Testimonials';
import { CTA } from '@/components/CTA';
import { Services } from '@/components/Services';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <About />
      <Stats />
      <Services/>
      <Steps />
      <Testimonials />
      <CTA />
    </main>
  );
}
