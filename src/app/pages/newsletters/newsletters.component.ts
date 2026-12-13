import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { NewsletterArticle } from '../../models/newsletter.model';
import { NewsletterService } from '../../services/newsletter.service';
import { PageBannerComponent } from '../../shared/page-banner/page-banner.component';

@Component({
  selector: 'app-newsletters',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBannerComponent],
  templateUrl: './newsletters.component.html',
  styleUrls: ['./newsletters.component.scss'],
})
export class NewslettersComponent implements OnInit {
  articles$!: Observable<NewsletterArticle[]>;

  constructor(private newsletterService: NewsletterService) {}

  ngOnInit(): void {
    this.articles$ = this.newsletterService.getArticles();
  }

  getExcerpt(article: NewsletterArticle, maxLength = 165): string {
    if (!article.paragraphs?.length) {
      return '';
    }
    const candidate =
      article.paragraphs.length > 1 && article.paragraphs[0].length < 60
        ? article.paragraphs[1]
        : article.paragraphs[0];

    if (candidate.length <= maxLength) {
      return candidate;
    }
    return candidate.slice(0, maxLength).replace(/\s+\S*$/, '') + '...';
  }
}
