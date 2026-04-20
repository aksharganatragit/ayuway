import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Leaf,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Quote,
  Star,
  Droplet,
  Flame,
  Wind,
  Orbit,
} from 'lucide-angular';
import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';
import { AyurvedicLoopComponent } from '../../shared/components/ayurvedic-loop/ayurvedic-loop';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    LucideAngularModule,
    ProductCardComponent,
    AyurvedicLoopComponent,
    RevealDirective,
  ],
  template: `
    <!-- ========== HERO ========== -->
    <section class="relative overflow-hidden gradient-hero">
      <!-- decorative leaves -->
      <div class="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-sage-200/40 blur-3xl"></div>
      <div class="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-turmeric-200/50 blur-3xl"></div>

      <div class="max-container relative px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div class="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <!-- Text -->
          <div class="relative z-10 text-center lg:text-left">
            <div
              [appReveal]="0"
              class="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-medium text-sage-800 shadow-soft mb-6"
            >
              <lucide-icon [img]="SparklesIcon" [size]="14" class="text-turmeric-600"></lucide-icon>
              Authentic Ayurvedic wellness · Since tradition
            </div>

            <h1
              [appReveal]="100"
              class="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-sage-900 text-balance"
            >
              Ancient wisdom.
              <br />
              <span class="relative inline-block">
                <span class="relative z-10 text-sage-800">Everyday rituals.</span>
                <span
                  class="absolute -bottom-2 left-0 h-3 w-full rounded-full bg-turmeric-300 -z-0 opacity-70"
                ></span>
              </span>
            </h1>

            <p
              [appReveal]="200"
              class="mt-6 text-lg md:text-xl text-charcoal-light leading-relaxed max-w-xl lg:mx-0 mx-auto"
            >
              Crafted with desi Gir cow Panchagavya, rare herbs, and modern science.
              Pure Ayurveda for a pure you.
            </p>

            <div [appReveal]="300" class="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a routerLink="/shop" class="btn-primary group text-base">
                Shop the range
                <lucide-icon
                  [img]="ArrowIcon"
                  [size]="18"
                  class="transition-transform group-hover:translate-x-1"
                ></lucide-icon>
              </a>
              <a routerLink="/about" class="btn-secondary">Our philosophy</a>
            </div>

            <!-- Mini trust strip -->
            <div [appReveal]="400" class="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div>
                <div class="font-display text-3xl font-bold text-sage-900">100%</div>
                <div class="text-xs text-charcoal-soft">Ayurvedic</div>
              </div>
              <div>
                <div class="font-display text-3xl font-bold text-sage-900">0</div>
                <div class="text-xs text-charcoal-soft">Harsh chemicals</div>
              </div>
              <div>
                <div class="font-display text-3xl font-bold text-sage-900">A2</div>
                <div class="text-xs text-charcoal-soft">Gir cow purity</div>
              </div>
            </div>
          </div>

          <!-- Hero animated loop -->
          <div [appReveal]="200" class="relative mx-auto w-full max-w-lg">
            <app-ayurvedic-loop />
          </div>
        </div>
      </div>

      <!-- soft curve bottom -->
      <svg class="block w-full h-16 md:h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,50 Q360,100 720,50 T1440,50 L1440,100 L0,100 Z" fill="#FAF6EC" />
      </svg>
    </section>

    <!-- ========== CATEGORY TILES ========== -->
    <section class="section-padding">
      <div class="max-container">
        <div [appReveal]="0" class="max-w-2xl mx-auto text-center mb-12">
          <span class="text-xs uppercase tracking-[0.2em] text-turmeric-700 font-semibold">
            Shop by ritual
          </span>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold text-sage-900">
            Three ways to feel pure.
          </h2>
          <p class="mt-4 text-charcoal-light">
            Start your Ayuway ritual wherever your body asks you to.
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          @for (cat of categories(); track cat.slug; let i = $index) {
            <a
              [routerLink]="['/shop']"
              [queryParams]="{ cat: cat.slug }"
              [appReveal]="i * 100"
              class="group relative overflow-hidden rounded-3xl p-8 min-h-[320px] flex flex-col justify-between transition-all duration-500 hover:shadow-hover hover:-translate-y-2"
              [style.background-color]="cat.slug === 'wellness' ? '#E9F1E3' : cat.slug === 'personal-care' ? '#FCF1D2' : '#FDE5DB'"
            >
              <div class="absolute inset-0 bg-leaf-pattern opacity-30 transition-opacity group-hover:opacity-60"></div>
              <div class="relative z-10">
                <div
                  class="inline-grid h-14 w-14 place-items-center rounded-2xl shadow-soft transition-transform group-hover:rotate-6 group-hover:scale-110"
                  [style.background-color]="cat.accentColor"
                >
                  <lucide-icon [img]="iconFor(cat.icon)" [size]="26" class="text-white"></lucide-icon>
                </div>
                <h3 class="mt-5 font-display text-2xl font-bold text-sage-900">
                  {{ cat.label }}
                </h3>
                <p class="mt-1 text-sm text-charcoal-soft">{{ cat.tagline }}</p>
                <p class="mt-4 text-sm text-charcoal-light leading-relaxed">{{ cat.description }}</p>
              </div>
              <div class="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-800 group-hover:gap-3 transition-all">
                Explore
                <lucide-icon [img]="ArrowIcon" [size]="16"></lucide-icon>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- ========== BESTSELLERS ========== -->
    <section class="section-padding bg-white">
      <div class="max-container">
        <div [appReveal]="0" class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-turmeric-700 font-semibold">
              Customer favourites
            </span>
            <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold text-sage-900">
              Loved rituals.
            </h2>
          </div>
          <a routerLink="/shop" class="btn-ghost">
            View all products
            <lucide-icon [img]="ArrowIcon" [size]="16"></lucide-icon>
          </a>
        </div>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (product of bestsellers(); track product.code; let i = $index) {
            <div [appReveal]="i * 80">
              <app-product-card [product]="product" />
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ========== PANCHABHOOTA · FIVE ELEMENTS ========== -->
    <section class="section-padding relative overflow-hidden">
      <!-- decorative background gradient using all five element colours -->
      <div class="absolute inset-0 opacity-60" style="background: linear-gradient(135deg, #E9F1E3 0%, #FCF1D2 22%, #F9E4DD 44%, #DCEAF3 66%, #E5EAF4 100%);"></div>
      <div class="absolute inset-0 bg-leaf-pattern opacity-30"></div>

      <div class="max-container relative">
        <div [appReveal]="0" class="max-w-2xl mx-auto text-center mb-14">
          <span class="text-xs uppercase tracking-[0.3em] text-ether-600 font-semibold">
            पंचभूत · Panchabhoota
          </span>
          <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold text-sage-900 text-balance">
            Rooted in the five elements.
          </h2>
          <p class="mt-4 text-charcoal-light max-w-xl mx-auto">
            Every Ayuway formulation honours the panchabhoota — Earth, Water, Fire, Air, and
            Ether — the building blocks of existence in Ayurvedic philosophy.
          </p>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          @for (element of panchabhoota; track element.sanskrit; let i = $index) {
            <div
              [appReveal]="i * 100"
              class="group relative rounded-3xl bg-white/85 backdrop-blur p-6 shadow-soft transition-all hover:shadow-hover hover:-translate-y-2"
              [style.border-top]="'3px solid ' + element.colorAccent"
            >
              <!-- Glow on hover -->
              <div
                class="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                [style.background]="'radial-gradient(circle at 50% 0%, ' + element.colorSoft + ' 0%, transparent 70%)'"
              ></div>

              <div class="relative">
                <div
                  class="inline-grid h-14 w-14 place-items-center rounded-2xl shadow-soft text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  [style.background-color]="element.colorAccent"
                >
                  <lucide-icon [img]="element.icon" [size]="24"></lucide-icon>
                </div>

                <div class="mt-4 text-[10px] uppercase tracking-[0.2em] font-semibold" [style.color]="element.colorAccent">
                  {{ element.sanskrit }}
                </div>
                <h3 class="mt-1 font-display text-xl font-bold text-sage-900">
                  {{ element.title }}
                </h3>
                <p class="mt-2 text-sm text-charcoal-light leading-relaxed">
                  {{ element.copy }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ========== TESTIMONIAL ========== -->
    <section class="section-padding">
      <div class="max-container">
        <div [appReveal]="0" class="relative mx-auto max-w-4xl rounded-3xl bg-sage-900 text-cream p-10 md:p-16 text-center overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-turmeric-500 via-sage-400 to-terracotta"></div>
          <div class="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-turmeric-500/20 blur-3xl"></div>
          <div class="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sage-500/20 blur-3xl"></div>

          <lucide-icon [img]="QuoteIcon" [size]="48" class="text-turmeric-400 mx-auto"></lucide-icon>
          <p class="mt-6 font-display text-2xl md:text-3xl leading-relaxed text-balance">
            "Ayuway has made Ayurveda part of my morning coffee ritual.
            The Ashwasudha capsules gave me back my day."
          </p>
          <div class="mt-8 flex items-center justify-center gap-3">
            <div class="h-12 w-12 rounded-full bg-turmeric-400 grid place-items-center font-display text-sage-900 font-bold">
              SP
            </div>
            <div class="text-left">
              <div class="font-semibold">Sakshi Patel</div>
              <div class="text-xs text-cream/70">Verified customer · Mumbai</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== JOURNAL TEASER ========== -->
    <section class="section-padding bg-white">
      <div class="max-container">
        <div [appReveal]="0" class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-turmeric-700 font-semibold">
              The journal
            </span>
            <h2 class="mt-3 font-display text-4xl md:text-5xl font-bold text-sage-900">
              Ayurveda, read slowly.
            </h2>
          </div>
          <a href="#" class="btn-ghost">
            Read all
            <lucide-icon [img]="ArrowIcon" [size]="16"></lucide-icon>
          </a>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          @for (post of posts; track post.title; let i = $index) {
            <article
              [appReveal]="i * 100"
              class="group rounded-3xl overflow-hidden bg-cream-100 transition-all hover:shadow-hover"
            >
              <div class="relative aspect-[4/3] overflow-hidden">
                <img
                  [src]="post.image"
                  [alt]="post.title"
                  loading="lazy"
                  class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span
                  class="absolute top-4 left-4 rounded-full bg-cream-100/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-wider font-semibold text-sage-800"
                >
                  {{ post.tag }}
                </span>
              </div>
              <div class="p-6">
                <h3 class="font-display text-lg font-bold text-sage-900 group-hover:text-sage-700 transition-colors">
                  {{ post.title }}
                </h3>
                <p class="mt-2 text-sm text-charcoal-light line-clamp-2">{{ post.excerpt }}</p>
                <div class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-turmeric-700">
                  Read article
                  <lucide-icon [img]="ArrowIcon" [size]="14"></lucide-icon>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {
  private readonly productService = inject(ProductService);

  readonly categories = this.productService.categories;
  readonly bestsellers = computed(() => this.productService.bestsellers().slice(0, 4));
  readonly heroProduct = computed(() => this.productService.getByCode('AYU-GS-001'));

  readonly ArrowIcon = ArrowRight;
  readonly SparklesIcon = Sparkles;
  readonly LeafIcon = Leaf;
  readonly StarIcon = Star;
  readonly QuoteIcon = Quote;
  readonly FlameIcon = Flame;

  readonly panchabhoota = [
    {
      icon: Leaf,
      sanskrit: 'प्रित्वी · Prithvi',
      title: 'Earth',
      copy: 'Rooted in classical Vedic texts, grounded in grass-fed Gir cow Panchagavya.',
      colorAccent: '#476B3B',
      colorSoft: '#D4E4C9',
    },
    {
      icon: Droplet,
      sanskrit: 'जल · Jal',
      title: 'Water',
      copy: 'Gentle flow, cruelty-free. Never tested on animals; always plant-first sourcing.',
      colorAccent: '#4B92B3',
      colorSoft: '#B8D4E3',
    },
    {
      icon: Flame,
      sanskrit: 'अग्नि · Agni',
      title: 'Fire',
      copy: 'FDSA, FSSAI, AYUSH certified. Transformed by rigorous testing, not shortcuts.',
      colorAccent: '#D4A940',
      colorSoft: '#F8E0A4',
    },
    {
      icon: Wind,
      sanskrit: 'वायु · Vayu',
      title: 'Air',
      copy: 'No parabens, sulphates, or synthetic fragrance. Light, breathable, pure.',
      colorAccent: '#7891C9',
      colorSoft: '#D4DDF0',
    },
    {
      icon: Orbit,
      sanskrit: 'आकाश · Akasha',
      title: 'Ether',
      copy: 'Timeless wisdom, modern science. The space where tradition meets evidence.',
      colorAccent: '#D65340',
      colorSoft: '#F0B4A8',
    },
  ];

  readonly posts = [
    {
      title: 'Abhyanga: the 10-minute morning ritual that changes everything',
      tag: 'Ritual',
      excerpt:
        'Classical oil massage is more than self-care — it\'s a complete nervous system reset. Here\'s how to start.',
      image:
        'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=70',
    },
    {
      title: 'Why A2 Gir cow ghee is worth the premium',
      tag: 'Nutrition',
      excerpt:
        'A2 protein, grass-fed pastures, and the Bilona method — decoding the ghee that grandmothers knew was best.',
      image:
        'https://images.unsplash.com/photo-1604908177522-0ffa0a4c12d5?auto=format&fit=crop&w=800&q=70',
    },
    {
      title: 'Ashwagandha 101: the adaptogen for modern overwhelm',
      tag: 'Herbs',
      excerpt:
        'From traditional rasayana to clinical research — everything you need to know about Ayurveda\'s most famous root.',
      image:
        'https://images.unsplash.com/photo-1607512527076-71b9c28ba141?auto=format&fit=crop&w=800&q=70',
    },
  ];

  iconFor(name: string) {
    switch (name) {
      case 'leaf':
        return Leaf;
      case 'droplet':
        return Droplet;
      case 'flame':
        return Flame;
      default:
        return Leaf;
    }
  }
}
