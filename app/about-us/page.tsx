import { generateMetadata } from '@/lib/seo';
import { AboutHero } from '@/components/about/AboutHero';
import { Manifesto } from '@/components/about/Manifesto';
import { ValuesGrid } from '@/components/about/ValuesGrid';
import { TeamGrid } from '@/components/about/TeamGrid';
import { StatsBar } from '@/components/about/StatsBar';
import styles from './about.module.css';

export const metadata = generateMetadata(
  'About Us',
  'We are a collective of designers, strategists, and engineers building brands that define their generation.',
  '/about-us'
);

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <AboutHero />
      <Manifesto />
      <ValuesGrid />
      <TeamGrid />
      <StatsBar />
    </div>
  );
}
