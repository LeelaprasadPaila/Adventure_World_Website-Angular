import { Component } from '@angular/core';

interface JournalPost {
  id: string;
  title: string;
  category: 'Trail Guides' | 'Gear & Prep' | 'River Safety' | 'Wilderness Camp';
  readTime: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  body: string[];
}

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
  standalone: false
})
export class BlogComponent {
  categories: Array<'All' | 'Trail Guides' | 'Gear & Prep' | 'River Safety' | 'Wilderness Camp'> = [
    'All',
    'Trail Guides',
    'Gear & Prep',
    'River Safety',
    'Wilderness Camp'
  ];
  selectedCategory: 'All' | 'Trail Guides' | 'Gear & Prep' | 'River Safety' | 'Wilderness Camp' = 'All';

  posts: JournalPost[] = [
    {
      id: 'packing-hampta-pass',
      title: 'How to Pack for Hampta Pass & Kedarkantha (7-Layer Guide)',
      category: 'Gear & Prep',
      readTime: '5 min read',
      date: 'November 2026',
      author: 'Rocky Leela',
      image: 'assets/images/trek-hampta.jpg',
      excerpt: 'Stay warm, dry, and nimble when Himachal weather shifts from sunny meadows to freezing snow passes.',
      body: [
        'Himalayan treks above 12,000 ft reward smart layering. Pair a moisture-wicking thermal base with a fleece mid-layer and a windproof outer shell.',
        'Pack two pairs of woollen socks, waterproof ankle-support trekking shoes broken in 3 weeks prior, and keep all spare clothes inside waterproof dry-liners.'
      ]
    },
    {
      id: 'rishikesh-rapid-grades',
      title: 'Rishikesh Rafting 101: Reading Grade III & IV Ganga Rapids',
      category: 'River Safety',
      readTime: '6 min read',
      date: 'October 2026',
      author: 'Meera Nair',
      image: 'assets/images/rafting-rishikesh.jpg',
      excerpt: 'From Roller Coaster to Golf Course—understand how our river captains navigate Shivpuri’s famous whitewater.',
      body: [
        'Every rapid on the Ganga between Marine Drive and Laxman Jhula has a distinct current line. Look for the smooth downstream V-tongue marking the cleanest channel.',
        'Before pushing off, our Rescue 3 captains brief every paddler on T-grip paddle holds, high-siding commands, and calm defensive swimming posture.'
      ]
    },
    {
      id: 'spiti-stargazing-camps',
      title: 'Zero-Trace Basecamps Beside Chandratal & Spiti Valley',
      category: 'Wilderness Camp',
      readTime: '4 min read',
      date: 'September 2026',
      author: 'Vikram Rathore',
      image: 'assets/images/camp-spiti.jpg',
      excerpt: 'How we serve piping-hot Himalayan meals under the Milky Way while keeping fragile high-altitude lakes pristine.',
      body: [
        'Spiti’s high-altitude ecosystems are remarkably fragile. We use designated eco-camp zones away from the Chandratal shoreline and carry out every gram of waste.',
        'At 14,100 ft, hydration and warm ginger-garlic soup at sunset make all the difference for smooth acclimatization.'
      ]
    },
    {
      id: 'bir-billing-season',
      title: 'Best Months to Fly Bir Billing & Dive Havelock Island',
      category: 'Trail Guides',
      readTime: '5 min read',
      date: 'August 2026',
      author: 'Vikram Rathore',
      image: 'assets/images/paragliding-bir.jpg',
      excerpt: 'Plan your Indian adventure calendar around monsoon closures, clear thermal windows, and calm Andaman seas.',
      body: [
        'For Bir Billing paragliding, March–June and October–November deliver the cleanest thermals and crispest Dhauladhar views.',
        'Meanwhile, Havelock Island scuba visibility peaks from November through April when ocean currents stay gentle and sunlit.'
      ]
    }
  ];

  activePost: JournalPost | null = null;
  isVideoModalOpen = false;

  get filteredPosts(): JournalPost[] {
    if (this.selectedCategory === 'All') {
      return this.posts;
    }
    return this.posts.filter((p) => p.category === this.selectedCategory);
  }

  openPost(post: JournalPost): void {
    this.activePost = post;
  }

  closePost(): void {
    this.activePost = null;
  }

  openVideoModal(): void {
    this.isVideoModalOpen = true;
  }

  closeVideoModal(): void {
    this.isVideoModalOpen = false;
  }
}
