export type CategorySlug =
  | "network"
  | "cybersecurity"
  | "ethical-hacking"
  | "bug-bounty";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  description: string;
  accent: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export interface User {
  name: string;
  email: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}