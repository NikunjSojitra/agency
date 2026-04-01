import { generateMetadata } from '@/lib/seo';
import { ContactHero } from '@/components/contact/ContactHero';
import { ContactSplit } from '@/components/contact/ContactSplit';
import styles from './contact.module.css';

export const metadata = generateMetadata(
  'Contact',
  'Tell us about your project. Let\'s make something remarkable together.',
  '/contact'
);

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <ContactHero />
      <ContactSplit />
    </div>
  );
}
