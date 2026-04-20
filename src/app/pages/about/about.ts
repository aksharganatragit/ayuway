import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Leaf,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
} from 'lucide-angular';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  template: `
    <!-- Hero -->
    <section class="relative overflow-hidden gradient-hero py-20 md:py-28">
      <div class="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-turmeric-200/50 blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-sage-200/40 blur-3xl"></div>

      <div class="max-container px-4 sm:px-6 lg:px-8 relative">
        <div class="max-w-3xl mx-auto text-center">
          <span [appReveal]="0" class="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-medium text-sage-800 shadow-soft mb-6">
            <lucide-icon [img]="SparklesIcon" [size]="14" class="text-turmeric-600"></lucide-icon>
            Our story
          </span>
          <h1 [appReveal]="100" class="font-display text-5xl md:text-6xl font-extrabold text-sage-900 text-balance">
            Ayurveda, rebuilt for
            <span class="text-turmeric-600">modern life.</span>
          </h1>
          <p [appReveal]="200" class="mt-6 text-lg text-charcoal-light leading-relaxed">
            Ayuway was born from a simple frustration — that the wisdom our grandmothers trusted
            was getting lost in the noise. So we went back to the Vedas, and forward to the lab.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission -->
    <section class="section-padding">
      <div class="max-container">
        <div class="grid gap-12 lg:grid-cols-2 items-center">
          <div [appReveal]="0" class="relative">
            <div class="aspect-square rounded-3xl overflow-hidden shadow-card">
              <img
                src="https://images.unsplash.com/photo-1611073488360-1aeed5eef51f?auto=format&fit=crop&w=900&q=70"
                alt="Herbs"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-hover p-6 max-w-xs hidden md:block">
              <div class="font-display text-4xl font-bold text-sage-900">1000+</div>
              <div class="text-sm text-charcoal-soft mt-1">
                Classical formulations studied, refined, and tested before launch.
              </div>
            </div>
          </div>
          <div [appReveal]="100" class="space-y-6">
            <span class="text-xs uppercase tracking-[0.2em] text-turmeric-700 font-semibold">
              Our mission
            </span>
            <h2 class="font-display text-4xl md:text-5xl font-bold text-sage-900">
              Ancient recipes. Modern quality.
            </h2>
            <p class="text-charcoal-light leading-relaxed">
              Each Ayuway product begins in a traditional Ayurvedic text and passes through
              contemporary quality checks — microbial testing, heavy metals screening, potency validation.
              Nothing reaches you that wouldn't reach a scientist.
            </p>
            <p class="text-charcoal-light leading-relaxed">
              We source from farmer collectives across India — turmeric from Erode, saffron from Kashmir,
              Bhringraj from the Western Ghats. Our Panchagavya comes only from pasture-raised desi Gir cows.
            </p>
            <a routerLink="/shop" class="btn-primary inline-flex">
              Explore our products
              <lucide-icon [img]="ArrowIcon" [size]="18"></lucide-icon>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="section-padding bg-white">
      <div class="max-container">
        <div [appReveal]="0" class="max-w-2xl mx-auto text-center mb-12">
          <span class="text-xs uppercase tracking-[0.2em] text-turmeric-700 font-semibold">What we stand for</span>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold text-sage-900">
            Four non-negotiables.
          </h2>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (v of values; track v.title; let i = $index) {
            <div [appReveal]="i * 100" class="rounded-3xl bg-cream-100 p-8 border border-sage-100 transition-all hover:shadow-card hover:-translate-y-1">
              <div class="inline-grid h-14 w-14 place-items-center rounded-2xl bg-sage-800 text-cream shadow-soft">
                <lucide-icon [img]="v.icon" [size]="22"></lucide-icon>
              </div>
              <h3 class="mt-5 font-display text-xl font-bold text-sage-900">{{ v.title }}</h3>
              <p class="mt-2 text-sm text-charcoal-light leading-relaxed">{{ v.copy }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding">
      <div class="max-container">
        <div [appReveal]="0" class="rounded-3xl bg-sage-900 text-cream p-12 md:p-20 text-center relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-turmeric-500 via-sage-400 to-terracotta"></div>
          <h2 class="font-display text-3xl md:text-5xl font-bold">
            Ready to start your ritual?
          </h2>
          <p class="mt-4 text-cream/80 max-w-xl mx-auto">
            Every product we make is a small invitation back to a slower, wiser life.
          </p>
          <a routerLink="/shop" class="btn-primary mt-8 inline-flex">
            Shop Ayuway
            <lucide-icon [img]="ArrowIcon" [size]="18"></lucide-icon>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly ArrowIcon = ArrowRight;
  readonly SparklesIcon = Sparkles;

  readonly values = [
    { icon: Leaf, title: 'Pure Ayurveda', copy: 'Classical formulations enhanced with modern quality controls.' },
    { icon: ShieldCheck, title: 'Tested Rigorously', copy: 'Every batch screened for microbes, heavy metals, and potency.' },
    { icon: HeartHandshake, title: 'Ethically Sourced', copy: 'We pay fair, we audit annually, we know our farmers by name.' },
    { icon: Sparkles, title: 'Zero Compromises', copy: 'No parabens, sulphates, synthetic fragrance, or artificial colour.' },
  ];
}
