import { Metadata } from 'next';

export function generateMetadata(
  title: string,
  description: string,
  path: string,
  keywords: string[] = []
): Metadata {
  const url = `https://lumina.studio${path}`;
  
  return {
    title: `${title} | Lumina Studio — Creative Agency`,
    description,
    keywords: [
      'Creative Agency',
      'Design Studio',
      'Digital Experience',
      'Brand Identity',
      'Strategy',
      ...keywords
    ],
    openGraph: {
      title: `${title} | Lumina Studio`,
      description,
      url,
      siteName: 'Lumina Studio',
      images: [
        {
          url: 'https://picsum.photos/seed/luminaog/1200/630',
          width: 1200,
          height: 630,
          alt: 'Lumina Studio',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Lumina Studio`,
      description,
      images: ['https://picsum.photos/seed/luminaog/1200/630'],
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: url,
    },
  };
}
