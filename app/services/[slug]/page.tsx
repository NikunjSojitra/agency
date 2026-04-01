import { services } from '@/data/services';
import { notFound } from 'next/navigation';
import { generateMetadata as generateSeoMetadata } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { GsapScrollReveal } from '@/components/ui/GsapScrollReveal';
import { SectionLabel } from '@/components/ui/SectionLabel';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return generateSeoMetadata(
    service.name,
    service.headline,
    `/services/${service.slug}`
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--ink)] pt-64 pb-56">
      <div className="mx-auto max-w-[var(--container)] px-6 md:px-12">
        <GsapScrollReveal>
          <SectionLabel>Service</SectionLabel>
          <h1 className="mt-8 text-5xl font-normal leading-[1.1] tracking-tight md:text-7xl lg:text-8xl" style={{ fontFamily: "var(--font-display)" }}>
            {service.name}
          </h1>
        </GsapScrollReveal>

        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <GsapScrollReveal delay={0.2}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </GsapScrollReveal>

          <div className="flex flex-col justify-center">
            <GsapScrollReveal delay={0.3}>
              <h2 className="text-3xl font-normal leading-tight md:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
                {service.headline}
              </h2>
              <p className="mt-8 text-lg font-light leading-relaxed text-[var(--silver)] md:text-xl">
                {service.description}
              </p>
            </GsapScrollReveal>

            <GsapScrollReveal delay={0.4} className="mt-16">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--dust)]">Key Deliverables</h3>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {service.deliverables.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-lg font-light text-[var(--parchment)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </GsapScrollReveal>

            <GsapScrollReveal delay={0.5} className="mt-16">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[var(--parchment)] transition-colors hover:text-[var(--gold)]"
              >
                Start a project with us
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 transition-all duration-500 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
                  →
                </span>
              </Link>
            </GsapScrollReveal>
          </div>
        </div>

        <div className="mt-32 border-t border-black/10 pt-24">
          <GsapScrollReveal>
            <h2 className="text-4xl font-normal tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
              Other Services
            </h2>
          </GsapScrollReveal>
          
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.filter(s => s.slug !== slug).slice(0, 3).map((s, i) => (
              <GsapScrollReveal key={s.id} delay={i * 0.1}>
                <Link href={`/services/${s.slug}`} className="group block">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
                    <Image
                      src={s.image}
                      alt={s.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-normal text-[var(--parchment)] group-hover:text-[var(--gold)] transition-colors">
                    {s.name}
                  </h3>
                </Link>
              </GsapScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
