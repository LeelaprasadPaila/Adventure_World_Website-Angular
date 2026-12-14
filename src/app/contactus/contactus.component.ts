import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

interface SubmittedInquiry {
  name: string;
  phone: string;
  email: string;
  expedition: string;
  travelers: number;
  preferredDate: string;
  message: string;
}

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css'],
  standalone: false
})
export class ContactusComponent implements OnInit {
  contactForm: FormGroup;
  submittedData: SubmittedInquiry | null = null;
  expeditionOptions = [
    'Rishikesh Ganga Whitewater & Camp (₹2,499)',
    'Bir Billing Tandem Paragliding (₹4,499)',
    'Hampta Pass Himalayan Crossover (₹9,499)',
    'Spiti Valley & Chandratal Expedition (₹18,999)',
    'Havelock Island Scuba Dive (₹4,500)',
    'Jaisalmer Thar Dunes Starlight Camp (₹3,499)',
    'Kedarkantha 12,500 ft Summit Trek (₹8,950)',
    'Zanskar River & Leh-Ladakh Rafting (₹24,999)',
    'Rishikesh 83m Bungee & Rapids Combo (₹3,999)',
    'Custom India Group Expedition'
  ];

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{7,20}$/)]],
      email: ['', [Validators.required, Validators.email]],
      expedition: ['Rishikesh Ganga Whitewater & Camp (₹2,499)', Validators.required],
      travelers: [2, [Validators.required, Validators.min(1), Validators.max(30)]],
      preferredDate: [''],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const trip = params.get('trip');
      const travelers = Number(params.get('travelers'));

      if (trip) {
        const match = this.expeditionOptions.find((opt) =>
          opt.toLowerCase().includes(trip.toLowerCase())
        );
        const selected = match ?? trip;
        if (!this.expeditionOptions.includes(selected)) {
          this.expeditionOptions = [selected, ...this.expeditionOptions];
        }
        this.contactForm.patchValue({ expedition: selected });
      }
      if (!Number.isNaN(travelers) && travelers >= 1 && travelers <= 30) {
        this.contactForm.patchValue({ travelers });
      }
    });
  }

  isInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submittedData = this.contactForm.value as SubmittedInquiry;
  }

  resetForm(): void {
    this.submittedData = null;
    this.contactForm.reset({
      expedition: 'Rishikesh Ganga Whitewater & Camp (₹2,499)',
      travelers: 2
    });
  }
}
