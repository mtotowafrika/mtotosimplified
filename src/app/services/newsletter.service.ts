import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { NEWSLETTER_ARTICLES } from '../data/newsletters';
import { GalleryItem, GalleryPhoto, NewsletterArticle } from '../models/newsletter.model';

@Injectable({
  providedIn: 'root',
})
export class NewsletterService {
  /**
   * Returns all articles sorted newest-first by `date` (ISO YYYY-MM-DD).
   */
  getArticles(): Observable<NewsletterArticle[]> {
    const sorted = [...NEWSLETTER_ARTICLES].sort(
      (a, b) => Date.parse(b.date) - Date.parse(a.date)
    );
    return of(sorted);
  }

  getArticleBySlug(slug: string): Observable<NewsletterArticle | undefined> {
    return of(NEWSLETTER_ARTICLES.find((article) => article.slug === slug));
  }

  normalizeGallery(items?: GalleryItem[]): GalleryPhoto[] {
    if (!items?.length) {
      return [];
    }
    return items.map((item) =>
      typeof item === 'string' ? { src: item } : item
    );
  }
}
