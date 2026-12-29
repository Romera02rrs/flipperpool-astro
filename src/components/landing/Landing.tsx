import Nav from './Nav';
import SectionRail from './SectionRail';
import Hero from './Hero';
import Marquee from './Marquee';
import Legacy from './Legacy';
import Archive from './Archive';
import Services from './Services';
import Process from './Process';
import SimulatorTeaser from './SimulatorTeaser';
import Gallery from './Gallery';
import Testimonials from './Testimonials';
import Value from './Value';
import Contact from './Contact';
import Faq from './Faq';
import Footer from './Footer';
import { I18nProvider } from '../../i18n/context';
import type { Dictionary } from '../../i18n';

export default function Landing({ dict }: { dict: Dictionary }) {
  return (
    <I18nProvider dict={dict}>
      <main className="overflow-x-clip">
        <Nav />
        <SectionRail />
        <Hero />
        <Marquee />
        <Legacy />
        <Archive />
        <Services />
        <Process />
        <SimulatorTeaser />
        <Gallery />
        <Testimonials />
        <Value />
        <Contact />
        <Faq />
        <Footer />
      </main>
    </I18nProvider>
  );
}
