export interface GalleryPhoto {
  src: string;
  caption?: string;
}

export type GalleryItem = string | GalleryPhoto;

export interface NewsletterArticle {
  /** URL slug and matching image folder under assets/images/newsletters/<slug>/ */
  slug: string;
  /** Compulsory article headline */
  title: string;
  /** Optional subtitle displayed below the title */
  subtitle?: string;
  /** Compulsory main story photo path, e.g. assets/images/newsletters/<slug>/story.jpg */
  storyPhoto: string;
  /** Body paragraphs rendered in order */
  paragraphs: string[];
  /** Optional extra photos displayed in a clickable lightbox gallery */
  gallery?: GalleryItem[];
  /** Author name */
  writtenBy: string;
  /** Optional author contact email */
  authorEmail?: string;
  /** ISO date string (YYYY-MM-DD) used for sorting newest-first and formatting */
  date: string;
}
