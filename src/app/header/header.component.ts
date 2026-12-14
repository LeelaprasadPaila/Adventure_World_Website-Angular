import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

interface PageMeta {
  title: string;
  subtitle: string;
  eyebrow: string;
}

interface HeroSpotlight {
  tag: string;
  title: string;
  location: string;
  duration: string;
  price: string;
  category: string;
  image: string;
}

const ROUTE_META: Record<string, PageMeta> = {
  '/about': {
    eyebrow: 'Our Story',
    title: 'Born in the Indian Himalayas',
    subtitle: 'Twelve years of guiding explorers safely across wild Indian rivers, high-altitude passes, and coastal reefs.'
  },
  '/services': {
    eyebrow: 'India Expeditions',
    title: 'Thrills Across Every Terrain',
    subtitle: 'From Rishikesh Grade IV rapids to Bir Billing skies and Andaman coral reefs—explore curated trips in INR.'
  },
  '/blog': {
    eyebrow: 'Field Journal',
    title: 'Stories & Expedition Reels',
    subtitle: 'Trail guides, packing checklists, and behind-the-scenes dispatches from across India.'
  },
  '/contactus': {
    eyebrow: 'India Trip Desk',
    title: 'Request A Call Back',
    subtitle: 'Share your dream Indian destination, travel dates, and group size—our expedition planners respond within 24 hours.'
  }
};

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: false
})
export class HeaderComponent implements OnInit, OnDestroy {
  isHome = true;
  isMobileMenuOpen = false;
  quickQuery = '';
  quickCategory = 'All';
  activeSpotlightIndex = 0;
  currentMeta: PageMeta = ROUTE_META['/about'];
  private routerSub?: Subscription;

  spotlights: HeroSpotlight[] = [
    {
      tag: 'Trending #1',
      title: 'Ganga Whitewater & Camp',
      location: 'Rishikesh, Uttarakhand',
      duration: '2 Days / 1 Night',
      price: '₹2,499',
      category: 'Rafting',
      image: 'assets/images/rafting-rishikesh.jpg'
    },
    {
      tag: 'Sky Thrill',
      title: 'Bir Billing Paragliding',
      location: 'Kangra Valley, Himachal',
      duration: '2 Days / 1 Night',
      price: '₹4,499',
      category: 'Paragliding',
      image: 'assets/images/paragliding-bir.jpg'
    },
    {
      tag: 'Himalayan Classic',
      title: 'Hampta Pass Crossover',
      location: 'Manali to Spiti, Himachal',
      duration: '4 Days / 3 Nights',
      price: '₹9,499',
      category: 'Trekking',
      image: 'assets/images/trek-hampta.jpg'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateRouteState(this.router.url);
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateRouteState(event.urlAfterRedirects);
        this.isMobileMenuOpen = false;
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  selectSpotlight(index: number): void {
    this.activeSpotlightIndex = index;
  }

  onQuickSearch(): void {
    const queryParams: Record<string, string> = {};
    if (this.quickCategory && this.quickCategory !== 'All') {
      queryParams['category'] = this.quickCategory;
    }
    if (this.quickQuery.trim()) {
      queryParams['q'] = this.quickQuery.trim();
    }
    this.router.navigate(['/services'], { queryParams });
  }

  private updateRouteState(url: string): void {
    const cleanPath = url.split('?')[0].split('#')[0] || '/';
    this.isHome = cleanPath === '/' || cleanPath === '';
    if (!this.isHome) {
      this.currentMeta = ROUTE_META[cleanPath] ?? {
        eyebrow: 'A-World India',
        title: 'Adventure Awaits',
        subtitle: 'Curated outdoor expeditions across India.'
      };
    }
  }
}
