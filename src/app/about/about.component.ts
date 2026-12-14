import { Component } from '@angular/core';

interface Guide {
  name: string;
  role: string;
  experience: string;
  avatar: string;
  specialty: string;
}

interface Milestone {
  year: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  standalone: false
})
export class AboutComponent {
  guides: Guide[] = [
    {
      name: 'Rocky Leela',
      role: 'Founder & Lead Expeditionist',
      experience: '12 Years Guiding',
      avatar: 'assets/images/client-img.png',
      specialty: 'NIM Certified • Hampta, Spiti & Ladakh Passes'
    },
    {
      name: 'Meera Nair',
      role: 'River & Marine Safety Director',
      experience: '9 Years Guiding',
      avatar: 'assets/images/client-img1.png',
      specialty: 'Rescue 3 Swiftwater • Ganga & Zanskar Rapids'
    },
    {
      name: 'Vikram Rathore',
      role: 'Paragliding & Desert Ops Lead',
      experience: '10 Years Guiding',
      avatar: 'assets/images/client-img2.png',
      specialty: 'APPI Tandem Pilot • Bir Billing & Thar Camps'
    }
  ];

  milestones: Milestone[] = [
    {
      year: '2014',
      title: 'Rishikesh River Basecamp',
      detail: 'Started running Grade III–IV Ganga rafting and riverside camps with four certified river captains.'
    },
    {
      year: '2018',
      title: 'Himalayan Trekking Division',
      detail: 'Expanded to Himachal & Uttarakhand high-altitude trails including Hampta Pass and Kedarkantha.'
    },
    {
      year: '2022',
      title: 'Andaman & Thar Expansion',
      detail: 'Added PADI Scuba Diving in Havelock and luxury desert camps in Jaisalmer—crossing 10,000+ explorers.'
    },
    {
      year: '2026',
      title: 'Pan-India Digital Trail Desk',
      detail: 'Launched instant INR trip estimation, curated weekend batches, and custom corporate expeditions.'
    }
  ];
}
