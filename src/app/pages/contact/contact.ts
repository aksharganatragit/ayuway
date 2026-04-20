import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Check,
  Sparkles,
} from 'lucide-angular';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, LucideAngularModule, RevealDirective],
  template: `
    <section class="gradient-hero py-16 md:py-24">
      <div class="max-container px-4 sm:px-6 lg:px-8 text-center">
        <span [appReveal]="0" class="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-medium text-sage-800 shadow-soft mb-6">
          <lucide-icon [img]="SparklesIcon" [size]="14" class="text-turmeric-600"></lucide-icon>
          We'd love to hear from you
        </span>
        <h1 [appReveal]="100" class="font-display text-5xl md:text-6xl font-extrabold text-sage-900">
          Get in touch.
        </h1>
        <p [appReveal]="200" class="mt-4 text-charcoal-light max-w-xl mx-auto">
          Questions about ingredients, a bulk order, or want to become a distributor? Reach out.
        </p>
      </div>
    </section>

    <section class="section-padding">
      <div class="max-container px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 lg:grid-cols-3">
          <!-- Info cards -->
          <div class="space-y-4">
            @for (info of contacts; track info.label; let i = $index) {
              <div [appReveal]="i * 80" class="rounded-2xl bg-white shadow-soft p-5 flex gap-4 items-start transition-all hover:shadow-card">
                <div class="grid h-11 w-11 place-items-center rounded-xl bg-sage-100 text-sage-800 flex-shrink-0">
                  <lucide-icon [img]="info.icon" [size]="20"></lucide-icon>
                </div>
                <div>
                  <div class="text-xs uppercase tracking-wider text-sage-600 font-semibold">
                    {{ info.label }}
                  </div>
                  <div class="mt-1 text-sm text-sage-900 font-medium whitespace-pre-line">
                    {{ info.value }}
                  </div>
                  <div class="text-xs text-charcoal-soft mt-1">{{ info.hint }}</div>
                </div>
              </div>
            }
          </div>

          <!-- Form -->
          <div [appReveal]="100" class="lg:col-span-2 rounded-3xl bg-white shadow-card p-8 md:p-10">
            @if (sent()) {
              <div class="text-center py-10">
                <div class="h-20 w-20 rounded-full bg-sage-100 grid place-items-center mx-auto mb-4">
                  <lucide-icon [img]="CheckIcon" [size]="40" class="text-sage-700"></lucide-icon>
                </div>
                <h3 class="font-display text-2xl font-bold text-sage-900">Thank you!</h3>
                <p class="mt-2 text-charcoal-light">
                  We've received your message. Our team will get back within 24 hours.
                </p>
                <button type="button" (click)="reset()" class="btn-secondary mt-6">
                  Send another message
                </button>
              </div>
            } @else {
              <h2 class="font-display text-2xl font-bold text-sage-900">Send us a message</h2>
              <form (submit)="submit($event)" class="mt-6 space-y-4">
                <div class="grid gap-4 md:grid-cols-2">
                  <div>
                    <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Name</label>
                    <input [(ngModel)]="form.name" name="name" required class="input-field mt-1.5" placeholder="Your full name" />
                  </div>
                  <div>
                    <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Email</label>
                    <input [(ngModel)]="form.email" name="email" type="email" required class="input-field mt-1.5" placeholder="you@email.com" />
                  </div>
                </div>
                <div>
                  <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Subject</label>
                  <select [(ngModel)]="form.subject" name="subject" required class="input-field mt-1.5 appearance-none">
                    <option value="">Choose a topic</option>
                    <option>Product question</option>
                    <option>Bulk order</option>
                    <option>Distributor enquiry</option>
                    <option>Support</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Message</label>
                  <textarea [(ngModel)]="form.message" name="message" required rows="5" class="input-field mt-1.5" placeholder="How can we help?"></textarea>
                </div>
                <button type="submit" class="btn-primary w-full">
                  Send message
                  <lucide-icon [img]="SparklesIcon" [size]="16"></lucide-icon>
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly sent = signal(false);

  form = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  readonly SparklesIcon = Sparkles;
  readonly CheckIcon = Check;

  readonly contacts = [
    { icon: MapPin, label: 'Visit us', value: 'Ayuway Pvt Ltd\n[Plot No. XX, Industrial Area]\n[City], India — 000000', hint: 'Mon–Sat · 10AM to 6PM' },
    { icon: Phone, label: 'Call us', value: '+91 000 000 0000', hint: 'Customer care · 9AM to 9PM' },
    { icon: Mail, label: 'Email us', value: 'hello@ayuway.in', hint: 'We reply within 24 hours' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+91 000 000 0000', hint: 'Quick replies, Mon–Sat' },
  ];

  submit(event: Event): void {
    event.preventDefault();
    this.sent.set(true);
  }

  reset(): void {
    this.form = { name: '', email: '', subject: '', message: '' };
    this.sent.set(false);
  }
}
