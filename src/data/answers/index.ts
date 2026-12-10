// Réponses courtes (GEO) : une page par question réelle vue dans Search Console.
// Ajouter une question = ajouter une entrée avec le même `id` dans en.json et fr.json.
import en from './en.json';
import fr from './fr.json';

export interface Answer {
  id: string;
  slug: string;
  question: string;
  title: string;
  description: string;
  short: string;
  steps: Array<{ title: string; text: string }>;
  om: string;
  faq: Array<{ question: string; answer: string }>;
  related: Array<{ label: string; href: string }>;
}

const data: Record<string, Answer[]> = { en, fr } as Record<string, Answer[]>;

export const answersBase: Record<string, string> = { en: '/answers', fr: '/fr/reponses' };
export const answers = (locale: string): Answer[] => data[locale] ?? [];
