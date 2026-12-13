import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { GalleryPhoto, NewsletterArticle } from '../../models/newsletter.model';
import { NewsletterService } from '../../services/newsletter.service';

interface TextSegment {
  text: string;
  href?: string;
}

@Component({
  selector: 'app-newsletter-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './newsletter-details.component.html',
  styleUrls: ['./newsletter-details.component.scss'],
})
export class NewsletterDetailsComponent implements OnInit {
  article: NewsletterArticle | undefined;
  galleryPhotos: GalleryPhoto[] = [];
  activePhotoIndex: number | null = null;

  private readonly urlPattern = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

  constructor(
    private route: ActivatedRoute,
    private newsletterService: NewsletterService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.activePhotoIndex = null;
      if (slug) {
        this.newsletterService.getArticleBySlug(slug).subscribe((found) => {
          this.article = found;
          this.galleryPhotos = this.newsletterService.normalizeGallery(
            found?.gallery
          );
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        this.article = undefined;
        this.galleryPhotos = [];
      }
    });
  }

  tokenizeParagraph(paragraph: string): TextSegment[] {
    const segments: TextSegment[] = [];
    let lastIndex = 0;

    for (const match of paragraph.matchAll(this.urlPattern)) {
      const matchedText = match[0];
      const startIndex = match.index ?? 0;

      if (startIndex > lastIndex) {
        segments.push({ text: paragraph.slice(lastIndex, startIndex) });
      }

      const cleanUrl = matchedText.replace(/[.,;!?)]+$/, '');
      const trailing = matchedText.slice(cleanUrl.length);
      const href = cleanUrl.startsWith('http')
        ? cleanUrl
        : `https://${cleanUrl}`;

      segments.push({ text: cleanUrl, href });
      if (trailing) {
        segments.push({ text: trailing });
      }

      lastIndex = startIndex + matchedText.length;
    }

    if (lastIndex < paragraph.length) {
      segments.push({ text: paragraph.slice(lastIndex) });
    }

    return segments.length ? segments : [{ text: paragraph }];
  }

  openLightbox(index: number): void {
    this.activePhotoIndex = index;
  }

  closeLightbox(): void {
    this.activePhotoIndex = null;
  }

  prevPhoto(): void {
    if (this.activePhotoIndex === null || this.galleryPhotos.length < 2) {
      return;
    }
    this.activePhotoIndex =
      (this.activePhotoIndex - 1 + this.galleryPhotos.length) %
      this.galleryPhotos.length;
  }

  nextPhoto(): void {
    if (this.activePhotoIndex === null || this.galleryPhotos.length < 2) {
      return;
    }
    this.activePhotoIndex =
      (this.activePhotoIndex + 1) % this.galleryPhotos.length;
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.activePhotoIndex === null) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      this.prevPhoto();
    } else if (event.key === 'ArrowRight') {
      this.nextPhoto();
    }
  }
}
