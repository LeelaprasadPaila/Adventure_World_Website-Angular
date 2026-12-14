import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

export type ExpeditionCategory = 'All' | 'Rafting' | 'Trekking' | 'Paragliding' | 'Camping' | 'Scuba';

export interface Expedition {
  id: string;
  title: string;
  location: string;
  category: Exclude<ExpeditionCategory, 'All'>;
  difficulty: 'Beginner' | 'Moderate' | 'Challenging';
  duration: string;
  groupSize: string;
  pricePerPerson: number;
  image: string;
  summary: string;
  highlights: string[];
  included: string[];
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  standalone: false
})
export class ServicesComponent implements OnInit {
  categories: ExpeditionCategory[] = ['All', 'Rafting', 'Trekking', 'Paragliding', 'Camping', 'Scuba'];
  selectedCategory: ExpeditionCategory = 'All';
  searchQuery = '';

  expeditions: Expedition[] = [
    {
      id: 'rishikesh-ganga-rafting',
      title: 'Rishikesh Ganga Whitewater & Camp',
      location: 'Rishikesh, Uttarakhand',
      category: 'Rafting',
      difficulty: 'Moderate',
      duration: '2 Days / 1 Night',
      groupSize: '4–12 Explorers',
      pricePerPerson: 2499,
      image: 'assets/images/rafting-rishikesh.jpg',
      summary: 'Charge through 16–26 km of Shivpuri to Laxman Jhula Grade III–IV rapids with riverside bonfire camping.',
      highlights: [
        '16–26 km continuous Ganga rapids (Roller Coaster & Golf Course)',
        'Cliff jumping & body-surfing in calm emerald pools',
        '1 night riverside Swiss camp with evening bonfire & meals'
      ],
      included: ['Helmet, PFD & drybags', 'All 3 camp meals & snacks', 'Safety kayak escort']
    },
    {
      id: 'bir-billing-paragliding',
      title: 'Bir Billing Tandem Paragliding',
      location: 'Bir Billing, Himachal Pradesh',
      category: 'Paragliding',
      difficulty: 'Beginner',
      duration: '2 Days / 1 Night',
      groupSize: '2–10 Explorers',
      pricePerPerson: 4499,
      image: 'assets/images/paragliding-bir.jpg',
      summary: 'Soar from Asia’s highest paragliding takeoff (2,400m) over the Dhauladhar snow range with APPI pilots.',
      highlights: [
        '20–30 minute high-altitude tandem flight from Billing to Bir',
        'Sunset ridge walk & Tibetan Colony cafe trail',
        'Overnight boutique camp stay with bonfire dinner'
      ],
      included: ['APPI certified pilot & harness', 'GoPro flight video', '1 night stay & breakfast']
    },
    {
      id: 'hampta-pass-trek',
      title: 'Hampta Pass Himalayan Crossover',
      location: 'Manali to Lahaul, Himachal',
      category: 'Trekking',
      difficulty: 'Moderate',
      duration: '4 Days / 3 Nights',
      groupSize: '6–14 Explorers',
      pricePerPerson: 9499,
      image: 'assets/images/trek-hampta.jpg',
      summary: 'Cross from lush Kullu pine meadows to the stark, snow-draped Lahaul desert at 14,100 ft.',
      highlights: [
        'Dramatic landscape shift at Hampta Pass (14,100 ft)',
        'Optional drive to crystal-blue Chandratal Lake',
        'Campsites at Jobra, Jwara, and Balu Ka Ghera'
      ],
      included: ['NIM certified trek leader', 'All tents, sleeping bags & gaiters', 'All nutritious mountain meals']
    },
    {
      id: 'spiti-valley-expedition',
      title: 'Spiti Valley & Chandratal Expedition',
      location: 'Spiti Valley, Himachal Pradesh',
      category: 'Camping',
      difficulty: 'Moderate',
      duration: '6 Days / 5 Nights',
      groupSize: '6–12 Explorers',
      pricePerPerson: 18999,
      image: 'assets/images/camp-spiti.jpg',
      summary: 'Journey across India’s cold desert—ancient Key Monastery, fossil villages, and Milky Way lakeside camps.',
      highlights: [
        'Stargazing camp beside Chandratal Moon Lake (14,100 ft)',
        'Visit Key Monastery, Hikkim (world’s highest post office) & Kibber',
        'Scenic Kunzum Pass & Atal Tunnel crossing'
      ],
      included: ['Tempo Traveller / 4x4 transit', 'Stays & Chandratal dome tents', 'Breakfast, dinner & permits']
    },
    {
      id: 'havelock-scuba-diving',
      title: 'Havelock Island Scuba Dive',
      location: 'Swaraj Dweep, Andaman',
      category: 'Scuba',
      difficulty: 'Beginner',
      duration: '1 Day (PADI DSD)',
      groupSize: '2–8 Explorers',
      pricePerPerson: 4500,
      image: 'assets/images/scuba-andaman.jpg',
      summary: 'Explore vibrant coral reefs, sea turtles, and clownfish in crystal-clear Andaman waters—no swimming required.',
      highlights: [
        '35–45 min guided underwater dive up to 12m depth',
        'Confined shallow-water training session before reef dive',
        'Complimentary underwater HD photos & video reel'
      ],
      included: ['PADI instructor (1:1 ratio)', 'Full scuba wetsuit & regulator', 'Underwater photos & video']
    },
    {
      id: 'jaisalmer-thar-camp',
      title: 'Jaisalmer Thar Dunes Starlight Camp',
      location: 'Sam Sand Dunes, Rajasthan',
      category: 'Camping',
      difficulty: 'Beginner',
      duration: '2 Days / 1 Night',
      groupSize: '2–16 Explorers',
      pricePerPerson: 3499,
      image: 'assets/images/desert-jaisalmer.jpg',
      summary: 'Sunset camel & jeep dune safari followed by Rajasthani Kalbeliya folk music and luxury Swiss tents.',
      highlights: [
        '4x4 Thar dune bashing & golden-hour camel ride',
        'Traditional Rajasthani cultural night & campfire dinner',
        'Private luxury Swiss tent with en-suite facilities'
      ],
      included: ['Jeep & camel safari', 'Dinner & morning breakfast', 'Cultural performance']
    },
    {
      id: 'kedarkantha-snow-trek',
      title: 'Kedarkantha 12,500 ft Summit Trek',
      location: 'Sankri, Uttarakhand',
      category: 'Trekking',
      difficulty: 'Moderate',
      duration: '5 Days / 4 Nights',
      groupSize: '6–14 Explorers',
      pricePerPerson: 8950,
      image: 'assets/images/hero-india.jpg',
      summary: 'India’s most iconic winter & spring snow summit trek through frozen Juda Ka Talab pine forests.',
      highlights: [
        '360-degree Himalayan summit panorama at 12,500 ft',
        'Camp beside frozen Juda Ka Talab alpine lake',
        'Perfect first Himalayan snow trek for beginners'
      ],
      included: ['Microspikes, gaiters & tents', 'Medical kit & oximeter checks', 'All meals from Sankri to Sankri']
    },
    {
      id: 'zanskar-ladakh-expedition',
      title: 'Zanskar River & Leh-Ladakh Rafting',
      location: 'Leh & Zanskar, Ladakh',
      category: 'Rafting',
      difficulty: 'Challenging',
      duration: '7 Days / 6 Nights',
      groupSize: '6–10 Explorers',
      pricePerPerson: 24999,
      image: 'assets/images/rafting-rishikesh.jpg',
      summary: 'Conquer the world’s highest commercial whitewater gorge at 11,500 ft plus Pangong Lake & Khardung La.',
      highlights: [
        'Grade IV Chilling-to-Nimmu Zanskar confluence run',
        'Drive over Khardung La (17,982 ft) to Nubra & Pangong',
        'Acclimatization day in Leh with local monastery tour'
      ],
      included: ['Drysuits & cold-water gear', 'All Ladakh inner-line permits', 'Hotels, camps & SUV transport']
    },
    {
      id: 'rishikesh-bungee-combo',
      title: 'Rishikesh 83m Bungee & Rapids Combo',
      location: 'Mohanchatti, Rishikesh',
      category: 'Paragliding',
      difficulty: 'Challenging',
      duration: '1 Day (Full Thrill)',
      groupSize: '1–10 Explorers',
      pricePerPerson: 3999,
      image: 'assets/images/paragliding-bir.jpg',
      summary: 'Leap from India’s highest fixed-platform 83m bungee cliff and hit afternoon Ganga rapids in one epic day.',
      highlights: [
        '83-meter Jumpin Heights style canyon bungee jump',
        '9 km afternoon Shivpuri whitewater rafting run',
        'Official "I Survived" bravery certificate & jump video'
      ],
      included: ['Jump master & safety harness', 'Rafting gear & guide', 'Daredevil certificate']
    }
  ];

  selectedExpedition: Expedition | null = null;
  travelersCount = 2;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const cat = params.get('category');
      const q = params.get('q');
      if (
        cat === 'Rafting' ||
        cat === 'Trekking' ||
        cat === 'Paragliding' ||
        cat === 'Camping' ||
        cat === 'Scuba'
      ) {
        this.selectedCategory = cat;
      }
      if (q !== null) {
        this.searchQuery = q;
      }
    });
  }

  get filteredExpeditions(): Expedition[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.expeditions.filter((item) => {
      const matchesCategory = this.selectedCategory === 'All' || item.category === this.selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.difficulty.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }

  setCategory(cat: ExpeditionCategory): void {
    this.selectedCategory = cat;
  }

  openExpedition(item: Expedition): void {
    this.selectedExpedition = item;
    this.travelersCount = 2;
  }

  closeModal(): void {
    this.selectedExpedition = null;
  }

  get estimatedTotal(): number {
    if (!this.selectedExpedition) {
      return 0;
    }
    const count = Math.max(1, Math.min(20, this.travelersCount || 1));
    return this.selectedExpedition.pricePerPerson * count;
  }

  formatInr(amount: number): string {
    return '₹' + amount.toLocaleString('en-IN');
  }

  bookExpedition(item: Expedition): void {
    const travelers = Math.max(1, Math.min(20, this.travelersCount || 2));
    this.selectedExpedition = null;
    this.router.navigate(['/contactus'], {
      queryParams: { trip: item.title, travelers }
    });
  }
}
