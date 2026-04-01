export interface Service {
  id: string;
  slug: string;
  number: string;
  name: string;
  headline: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  thumbnail: string;
  tall: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
