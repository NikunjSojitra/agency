import { generateMetadata } from '@/lib/seo';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServicesAccordion } from '@/components/services/ServicesAccordion';
import { ServicesClosing } from '@/components/services/ServicesClosing';
import styles from './services.module.css';

export const metadata = generateMetadata(
  'Services',
  'Four interconnected disciplines, one integrated team. Brand & Identity, Digital Experience, Creative Direction, and Strategy.',
  '/services'
);

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <ServicesHero />
      <ServicesAccordion />
      <ServicesClosing />
    </div>
  );
}
