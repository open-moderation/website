// Pages de fond par sujet (mêmes sujets dans les 8 langues), choisies d'après les requêtes Search Console de décembre 2026.
import { tools } from './tools';
import { llm } from './llm';
import { policy } from './policy';

export interface Generator {
  title: string; placeLabel: string; places: string[]; levelLabel: string; levels: string[]; copy: string; copied: string;
  heads: string[]; spirit: string[]; base: string; extra: string[]; allowed: string; how: string; sanctions: string[]; appeal: string;
}
export interface Topic {
  crumb: string; title: string; description: string; h1: string; intro: string; short: string;
  tableTitle: string; head: string[]; rows: string[][];
  table2Title?: string; head2?: string[]; rows2?: string[][]; note2?: string;
  flow?: string[]; flowNote?: string[]; gen?: Generator;
  stepsTitle: string; steps: Array<[string, string]>;
  faq: Array<[string, string]>;
}
export type TopicId = 'tools' | 'llm' | 'policy';
export const topics: Record<TopicId, Record<string, Topic>> = { tools, llm, policy };
export const topicPaths: Record<TopicId, string> = {
  tools: '/social-media-moderation-tools', llm: '/llm-moderation', policy: '/content-moderation-policy-examples',
};
/** Pages existantes à lire ensuite : libellé pris dans le titre de la page de sujet ou ci-dessous. */
export const topicRelated: Record<TopicId, string[]> = {
  tools: ['/social-media-moderation', '/alternatives', '/pricing'],
  llm: ['/use-cases/ai-applications', '/content-moderation-api', '/alternatives/openai-moderation'],
  policy: ['/content-moderation-policy', '/dsa-compliance', '/glossary/moderation-policy'],
};
const labels: Record<string, Record<string, string>> = {
  en: { '/social-media-moderation': 'Social media moderation with OpenModeration', '/alternatives': 'All tool comparisons', '/pricing': 'Pricing', '/use-cases/ai-applications': 'Moderation for AI applications', '/content-moderation-api': 'Content moderation API', '/alternatives/openai-moderation': 'OpenAI Moderation compared', '/content-moderation-policy': 'How to write a moderation policy', '/dsa-compliance': 'DSA compliance', '/glossary/moderation-policy': 'Moderation policy: definition' },
  fr: { '/social-media-moderation': 'La modération des réseaux sociaux avec OpenModeration', '/alternatives': 'Tous les comparatifs d’outils', '/pricing': 'Tarifs', '/use-cases/ai-applications': 'Modération des applications d’IA', '/content-moderation-api': 'API de modération de contenu', '/alternatives/openai-moderation': 'OpenAI Moderation : comparatif', '/content-moderation-policy': 'Comment rédiger sa charte de modération', '/dsa-compliance': 'Conformité DSA', '/glossary/moderation-policy': 'Charte de modération : définition' },
  es: { '/social-media-moderation': 'Moderación de redes sociales con OpenModeration', '/alternatives': 'Todas las comparativas', '/pricing': 'Precios', '/use-cases/ai-applications': 'Moderación para aplicaciones de IA', '/content-moderation-api': 'API de moderación de contenidos', '/alternatives/openai-moderation': 'Comparativa con OpenAI Moderation', '/content-moderation-policy': 'Cómo redactar una política de moderación', '/dsa-compliance': 'Cumplimiento de la DSA', '/glossary/moderation-policy': 'Política de moderación: definición' },
  de: { '/social-media-moderation': 'Social-Media-Moderation mit OpenModeration', '/alternatives': 'Alle Tool-Vergleiche', '/pricing': 'Preise', '/use-cases/ai-applications': 'Moderation für KI-Anwendungen', '/content-moderation-api': 'API für Content-Moderation', '/alternatives/openai-moderation': 'OpenAI Moderation im Vergleich', '/content-moderation-policy': 'Moderationsrichtlinien schreiben', '/dsa-compliance': 'DSA-Konformität', '/glossary/moderation-policy': 'Moderationsrichtlinie: Definition' },
  it: { '/social-media-moderation': 'Moderazione dei social con OpenModeration', '/alternatives': 'Tutti i confronti', '/pricing': 'Prezzi', '/use-cases/ai-applications': 'Moderazione per applicazioni di IA', '/content-moderation-api': 'API di moderazione dei contenuti', '/alternatives/openai-moderation': 'OpenAI Moderation a confronto', '/content-moderation-policy': 'Come scrivere una policy di moderazione', '/dsa-compliance': 'Conformità al DSA', '/glossary/moderation-policy': 'Policy di moderazione: definizione' },
  pt: { '/social-media-moderation': 'Moderação de redes sociais com o OpenModeration', '/alternatives': 'Todos os comparativos', '/pricing': 'Preços', '/use-cases/ai-applications': 'Moderação para aplicações de IA', '/content-moderation-api': 'API de moderação de conteúdo', '/alternatives/openai-moderation': 'OpenAI Moderation: comparativo', '/content-moderation-policy': 'Como escrever uma política de moderação', '/dsa-compliance': 'Conformidade com o DSA', '/glossary/moderation-policy': 'Política de moderação: definição' },
  pl: { '/social-media-moderation': 'Moderacja mediów społecznościowych z OpenModeration', '/alternatives': 'Wszystkie porównania', '/pricing': 'Cennik', '/use-cases/ai-applications': 'Moderacja aplikacji AI', '/content-moderation-api': 'API do moderacji treści', '/alternatives/openai-moderation': 'OpenAI Moderation: porównanie', '/content-moderation-policy': 'Jak napisać politykę moderacji', '/dsa-compliance': 'Zgodność z DSA', '/glossary/moderation-policy': 'Polityka moderacji: definicja' },
  nl: { '/social-media-moderation': 'Social media moderatie met OpenModeration', '/alternatives': 'Alle vergelijkingen', '/pricing': 'Prijzen', '/use-cases/ai-applications': 'Moderatie voor AI-toepassingen', '/content-moderation-api': 'API voor contentmoderatie', '/alternatives/openai-moderation': 'OpenAI Moderation vergeleken', '/content-moderation-policy': 'Een moderatiebeleid schrijven', '/dsa-compliance': 'DSA-naleving', '/glossary/moderation-policy': 'Moderatiebeleid: definitie' },
};
export const relatedLabel = (locale: string, path: string) => labels[locale][path];
/** Sources externes citées sous la réponse courte. */
export const topicSources: Partial<Record<TopicId, Array<[string, string]>>> = {
  llm: [['OpenAI', 'https://developers.openai.com/api/docs/guides/moderation'], ['Llama Guard 4', 'https://huggingface.co/meta-llama/Llama-Guard-4-12B'], ['OWASP LLM01', 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/']],
  policy: [['EUR-Lex 2022/2065', 'https://eur-lex.europa.eu/eli/reg/2022/2065/oj']],
};
