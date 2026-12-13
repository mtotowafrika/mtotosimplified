import { NewsletterArticle } from '../../models/newsletter.model';
import { demonstrationFarmArticle } from './2026-12-10-demonstration-farm';

/**
 * Add new newsletter articles here.
 * Ordering here does not matter — NewsletterService automatically sorts newest-first by `date`.
 */
export const NEWSLETTER_ARTICLES: NewsletterArticle[] = [
  demonstrationFarmArticle,
];
