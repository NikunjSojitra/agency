import { generateMetadata } from '@/lib/seo';
import { ParticleHero } from '@/components/ui/particle-hero';
import { LogoTicker } from '@/components/home/LogoTicker';
import { ServicesSection } from '@/components/home/ServicesSection';
import { AboutSection } from '@/components/home/AboutSection';
import { WorkSection } from '@/components/home/WorkSection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { TestimonialComponent } from '@/components/ui/testimonial';
import { ContactBanner } from '@/components/home/ContactBanner';

export const metadata = generateMetadata(
  'Home',
  'A creative studio building brands, platforms, and digital experiences for ambitious companies.',
  '/'
);

export default function Home() {
  return (
    <>
      <ParticleHero />
      <LogoTicker />
      <ServicesSection />
      <AboutSection />
      <WorkSection />
      <ProcessSection />
      <TestimonialComponent />
      <ContactBanner />
    </>
  );
}
