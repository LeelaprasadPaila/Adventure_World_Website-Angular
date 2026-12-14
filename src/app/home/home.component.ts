import { Component, OnDestroy, OnInit } from '@angular/core';

interface ServicePreview {
  title: string;
  location: string;
  category: string;
  image: string;
  duration: string;
  difficulty: string;
  priceFrom: string;
  summary: string;
}

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  trip: string;
  quote: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false
})
export class HomeComponent implements OnInit, OnDestroy {
  featuredServices: ServicePreview[] = [
    {
      title: 'Ganga Whitewater Rafting',
      location: 'Rishikesh, Uttarakhand',
      category: 'Rafting',
      image: 'assets/images/rafting-rishikesh.jpg',
      duration: '2 Days / 1 Night',
      difficulty: 'Grade III–IV',
      priceFrom: '₹2,499',
      summary: 'Charge through 16–26 km of emerald Himalayan rapids with cliff jumping and riverside bonfires.'
    },
    {
      title: 'Tandem Paragliding Flight',
      location: 'Bir Billing, Himachal',
      category: 'Paragliding',
      image: 'assets/images/paragliding-bir.jpg',
      duration: '2 Days / 1 Night',
      difficulty: 'Beginner Friendly',
      priceFrom: '₹4,499',
      summary: 'Launch from Asia’s highest paragliding takeoff at 2,400m over the Dhauladhar snow peaks.'
    },
    {
      title: 'Hampta Pass Alpine Trek',
      location: 'Manali to Spiti, Himachal',
      category: 'Trekking',
      image: 'assets/images/trek-hampta.jpg',
      duration: '4 Days / 3 Nights',
      difficulty: 'Moderate',
      priceFrom: '₹9,499',
      summary: 'Cross from lush Kullu meadows to dramatic moonscapes at 14,100 ft with certified trek leaders.'
    },
    {
      title: 'Chandratal Milky Way Camp',
      location: 'Spiti Valley, Himachal',
      category: 'Camping',
      image: 'assets/images/camp-spiti.jpg',
      duration: '6 Days / 5 Nights',
      difficulty: 'Moderate',
      priceFrom: '₹18,999',
      summary: 'Camp beneath crystal-clear Himalayan galaxies beside high-altitude turquoise glacial lakes.'
    },
    {
      title: 'Coral Reef Scuba Dive',
      location: 'Havelock, Andaman',
      category: 'Scuba',
      image: 'assets/images/scuba-andaman.jpg',
      duration: '1 Day (PADI DSD)',
      difficulty: 'All Levels',
      priceFrom: '₹4,500',
      summary: 'Glide through crystal turquoise waters over vibrant Andaman coral gardens with PADI instructors.'
    },
    {
      title: 'Thar Dunes Safari Camp',
      location: 'Jaisalmer, Rajasthan',
      category: 'Camping',
      image: 'assets/images/desert-jaisalmer.jpg',
      duration: '2 Days / 1 Night',
      difficulty: 'All Levels',
      priceFrom: '₹3,499',
      summary: 'Experience golden-hour dune bashing, starlit luxury Swiss tents, and Rajasthani folk evenings.'
    }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'Aarav Sharma',
      role: 'Bengaluru • Solo Trekker',
      avatar: 'assets/images/client-img2.png',
      trip: 'Hampta Pass Crossover Trek',
      quote:
        'Crossing from green Kullu valleys into the stark Lahaul desert was surreal. Our trek leader monitored oxygen daily, the camp food was piping hot, and every rupee felt worth it.'
    },
    {
      name: 'Ananya Verma',
      role: 'Mumbai • Weekend Explorer',
      avatar: 'assets/images/client-img1.png',
      trip: 'Bir Billing Paragliding & Camp',
      quote:
        'Taking off from Billing at sunset over the Dhauladhar range was pure magic! The crew handled all permits, GoPro footage, and our cozy cliffside camp seamlessly.'
    },
    {
      name: 'Kabir Singh',
      role: 'New Delhi • Group Lead',
      avatar: 'assets/images/client-img.png',
      trip: 'Rishikesh Shivpuri Rafting',
      quote:
        'Booked a 10-person batch for Rishikesh Grade IV rapids. Safety kayaks were right beside us on every big drop, and the riverside bonfire night was unforgettable.'
    }
  ];

  activeTestimonialIndex = 0;
  isVideoModalOpen = false;
  private carouselTimer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  selectTestimonial(index: number): void {
    this.activeTestimonialIndex = index;
  }

  prevTestimonial(): void {
    this.activeTestimonialIndex =
      (this.activeTestimonialIndex - 1 + this.testimonials.length) % this.testimonials.length;
  }

  nextTestimonial(): void {
    this.activeTestimonialIndex = (this.activeTestimonialIndex + 1) % this.testimonials.length;
  }

  startAutoSlide(): void {
    this.stopAutoSlide();
    this.carouselTimer = setInterval(() => {
      this.nextTestimonial();
    }, 6000);
  }

  stopAutoSlide(): void {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
      this.carouselTimer = undefined;
    }
  }

  openVideoModal(): void {
    this.isVideoModalOpen = true;
  }

  closeVideoModal(): void {
    this.isVideoModalOpen = false;
  }
}
