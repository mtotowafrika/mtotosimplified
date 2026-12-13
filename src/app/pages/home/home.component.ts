import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface HeroSlide {
  image: string;
  imagePosition: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaLink: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('youtubeVideo') youtubeVideo!: ElementRef;

  readonly heroSlides: HeroSlide[] = [
    {
      image: 'assets/images/happy.jpg',
      imagePosition: 'center 22%',
      title: "Mtoto W'Afrika",
      subtitle: 'Empowering children and communities for a brighter future.',
      ctaLabel: 'Sponsor a Child',
      ctaLink: '/programs/child-sponsorship',
    },
    {
      image:
        'assets/images/newsletters/2026-12-10-demonstration-farm/gallery-1.jpg',
      imagePosition: 'center 30%',
      title: 'Our School Community in Meaciku',
      subtitle:
        'Teachers, partners, and supporters nurturing over 100 young learners in Adjumani.',
      ctaLabel: 'Explore Nursery School',
      ctaLink: '/programs/nursery-school',
    },
    {
      image:
        'assets/images/newsletters/2026-12-10-demonstration-farm/story.jpg',
      imagePosition: 'center 35%',
      title: 'Planting Seeds of Hope',
      subtitle:
        'A new demonstration farm at Mtoto W’Afrika Christian Nursery School in Meaciku.',
      ctaLabel: 'Read Latest Newsletter',
      ctaLink: '/newsletters/2026-12-10-demonstration-farm',
    },
    {
      image:
        'assets/images/newsletters/2026-12-10-demonstration-farm/gallery-2.jpg',
      imagePosition: 'center 35%',
      title: 'Building Brighter Futures',
      subtitle:
        'Partner with us to bring education, clean water, and opportunity to Uganda.',
      ctaLabel: 'Support Our Work',
      ctaLink: '/donate',
    },
  ];

  activeSlide = 0;
  private autoSlideTimer: ReturnType<typeof setInterval> | null = null;
  private isPaused = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  nextSlide(): void {
    this.activeSlide = (this.activeSlide + 1) % this.heroSlides.length;
  }

  prevSlide(): void {
    this.activeSlide =
      (this.activeSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
  }

  pauseSlider(): void {
    this.isPaused = true;
  }

  resumeSlider(): void {
    this.isPaused = false;
  }

  private startAutoSlide(): void {
    if (typeof window === 'undefined') {
      return;
    }
    this.stopAutoSlide();
    this.autoSlideTimer = setInterval(() => {
      if (!this.isPaused) {
        this.nextSlide();
      }
    }, 6000);
  }

  private stopAutoSlide(): void {
    if (this.autoSlideTimer !== null) {
      clearInterval(this.autoSlideTimer);
      this.autoSlideTimer = null;
    }
  }

  ngAfterViewInit(): void {
    if (typeof document !== 'undefined') {
      const videoModalElement = document.getElementById('videoModal');
      if (videoModalElement) {
        videoModalElement.addEventListener('hidden.bs.modal', () => {
          if (this.youtubeVideo && this.youtubeVideo.nativeElement) {
            this.youtubeVideo.nativeElement.src = 'about:blank'; // Stop video playback
          }
        });
        videoModalElement.addEventListener('shown.bs.modal', () => {
          if (this.youtubeVideo && this.youtubeVideo.nativeElement) {
            const videoSrc =
              this.youtubeVideo.nativeElement.getAttribute('data-src');
            if (videoSrc) {
              this.youtubeVideo.nativeElement.src = videoSrc; // Start video playback
            }
          }
        });
      }
    }
  }
}