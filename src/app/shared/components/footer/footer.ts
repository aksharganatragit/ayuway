import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Leaf,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  ShieldCheck,
  Award,
  BadgeCheck,
  Sparkles,
} from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <footer class="relative overflow-hidden bg-sage-900 text-cream">
      <!-- decorative top leaves -->
      <div class="absolute top-0 left-0 w-full h-1" style="background: linear-gradient(90deg, #476B3B 0%, #E8C468 25%, #D65340 50%, #4B92B3 75%, #7891C9 100%);"></div>

      <!-- Newsletter band -->
      <div class="relative bg-gradient-to-br from-sage-800 via-sage-800 to-sage-900 py-12">
        <div class="max-container px-4 sm:px-6 lg:px-8">
          <div class="grid gap-6 md:grid-cols-2 items-center">
            <div>
              <h3 class="font-display text-2xl md:text-3xl font-bold text-cream">
                Join the Ayuway ritual.
              </h3>
              <p class="mt-2 text-cream/80 text-sm">
                Get ₹100 off your first order + Ayurveda tips, recipes, and early access drops.
              </p>
            </div>
            <form class="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                class="flex-1 rounded-full px-5 py-3 bg-cream-100 text-sage-900 placeholder:text-charcoal-soft focus:outline-none focus:ring-2 focus:ring-turmeric-500"
              />
              <button
                type="submit"
                class="inline-flex items-center justify-center gap-2 rounded-full bg-turmeric-500 px-6 py-3 font-display font-semibold text-sage-900 transition-all hover:bg-turmeric-400 hover:shadow-glow"
              >
                <lucide-icon [img]="SparklesIcon" [size]="16"></lucide-icon>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div class="max-container px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <!-- Brand block -->
          <div class="space-y-4">
            <div class="flex items-center gap-2">
              <div class="grid h-10 w-10 place-items-center rounded-full bg-turmeric-500 text-sage-900">
                <lucide-icon [img]="LeafIcon" [size]="20"></lucide-icon>
              </div>
              <span class="font-display text-2xl font-extrabold">Ayuway</span>
            </div>
            <p class="text-sm text-cream/70 leading-relaxed">
              Ancient Ayurvedic wisdom, crafted with modern science and packaged with care.
              Cruelty-free, chemical-free, soul-full.
            </p>
            <div class="flex items-center gap-3 pt-2">
              @for (s of socials; track s.name) {
                <a
                  [href]="s.href"
                  target="_blank"
                  rel="noopener"
                  [attr.aria-label]="s.name"
                  class="grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream transition-all hover:bg-turmeric-500 hover:text-sage-900 hover:scale-110"
                >
                  <lucide-icon [img]="s.icon" [size]="16"></lucide-icon>
                </a>
              }
            </div>
          </div>

          <!-- Shop -->
          <div>
            <h4 class="font-display text-sm uppercase tracking-widest text-turmeric-300 mb-4">
              Shop
            </h4>
            <ul class="space-y-2.5 text-sm text-cream/80">
              <li><a routerLink="/shop" [queryParams]="{ cat: 'wellness' }" class="hover:text-turmeric-300 transition-colors">Wellness Capsules</a></li>
              <li><a routerLink="/shop" [queryParams]="{ cat: 'personal-care' }" class="hover:text-turmeric-300 transition-colors">Personal Care</a></li>
              <li><a routerLink="/shop" [queryParams]="{ cat: 'panchagavya' }" class="hover:text-turmeric-300 transition-colors">Panchagavya Essentials</a></li>
              <li><a routerLink="/shop" class="hover:text-turmeric-300 transition-colors">All Products</a></li>
              <li><a routerLink="/distributor" class="hover:text-turmeric-300 transition-colors">Become a Partner</a></li>
            </ul>
          </div>

          <!-- Policies -->
          <div>
            <h4 class="font-display text-sm uppercase tracking-widest text-turmeric-300 mb-4">
              Our Policies
            </h4>
            <ul class="space-y-2.5 text-sm text-cream/80">
              <li><a href="#" class="hover:text-turmeric-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" class="hover:text-turmeric-300 transition-colors">Terms of Use</a></li>
              <li><a href="#" class="hover:text-turmeric-300 transition-colors">Refund Policy</a></li>
              <li><a href="#" class="hover:text-turmeric-300 transition-colors">Shipping Policy</a></li>
              <li><a href="#" class="hover:text-turmeric-300 transition-colors">Cancellation Policy</a></li>
              <li><a href="#" class="hover:text-turmeric-300 transition-colors">Grievance Redressal</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h4 class="font-display text-sm uppercase tracking-widest text-turmeric-300 mb-4">
              Get in Touch
            </h4>
            <ul class="space-y-3 text-sm text-cream/80">
              <li class="flex items-start gap-2">
                <lucide-icon [img]="MapIcon" [size]="16" class="mt-0.5 text-turmeric-300 flex-shrink-0"></lucide-icon>
                <span>
                  Ayuway Pvt Ltd<br />
                  [Plot No. XX, Industrial Area]<br />
                  [City], India — 000000
                </span>
              </li>
              <li class="flex items-center gap-2">
                <lucide-icon [img]="PhoneIcon" [size]="16" class="text-turmeric-300"></lucide-icon>
                <a href="tel:+910000000000" class="hover:text-turmeric-300">+91 000 000 0000</a>
              </li>
              <li class="flex items-center gap-2">
                <lucide-icon [img]="MailIcon" [size]="16" class="text-turmeric-300"></lucide-icon>
                <a href="mailto:hello@ayuway.in" class="hover:text-turmeric-300">hello&#64;ayuway.in</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Compliance strip -->
        <div class="mt-12 pt-8 border-t border-cream/10">
          <h4 class="font-display text-sm uppercase tracking-widest text-turmeric-300 mb-4 text-center">
            Certifications & Compliance
          </h4>
          <div class="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            @for (cert of certs; track cert.name) {
              <div
                class="flex items-center gap-2 rounded-2xl bg-cream/5 border border-cream/10 px-4 py-3 transition-all hover:bg-cream/10 hover:border-turmeric-500/40"
              >
                <lucide-icon [img]="cert.icon" [size]="20" class="text-turmeric-300"></lucide-icon>
                <div class="leading-tight">
                  <div class="text-xs font-semibold text-cream">{{ cert.name }}</div>
                  <div class="text-[10px] text-cream/60">{{ cert.sub }}</div>
                </div>
              </div>
            }
          </div>
          <div class="mt-4 text-center text-xs text-cream/60 space-y-0.5">
            <div>FSSAI Lic No: <span class="text-cream/80">[XXXXXXXXXXXX]</span></div>
            <div>GSTIN: <span class="text-cream/80">[XXAAAAXXXXAXZX]</span></div>
            <div>CIN: <span class="text-cream/80">[U00000AA0000PTC000000]</span></div>
          </div>
        </div>
      </div>

      <!-- Bottom strip -->
      <div class="bg-sage-900 border-t border-cream/10 py-6">
        <div class="max-container px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p class="text-xs text-cream/60">
            © {{ currentYear }} Ayuway Pvt Ltd. All rights reserved.
          </p>
          <p class="text-xs text-cream/60 flex items-center gap-2">
            Crafted with
            <span class="text-terracotta">♡</span>
            in India · Ancient wisdom, modern care
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly LeafIcon = Leaf;
  readonly MapIcon = MapPin;
  readonly PhoneIcon = Phone;
  readonly MailIcon = Mail;
  readonly SparklesIcon = Sparkles;

  readonly currentYear = new Date().getFullYear();

  readonly socials = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'YouTube', href: '#', icon: Youtube },
    { name: 'Twitter', href: '#', icon: Twitter },
  ];

  readonly certs = [
    { name: 'FDSA', sub: 'Certified', icon: Award },
    { name: 'FSSAI', sub: 'Food Safety', icon: ShieldCheck },
    { name: 'AYUSH', sub: 'Ministry Approved', icon: BadgeCheck },
    { name: 'ISO 9001', sub: 'Quality Mgmt', icon: ShieldCheck },
    { name: 'Cruelty-Free', sub: '100% Vegan', icon: Leaf },
  ];
}
