import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  OnInit,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Plus,
  Minus,
  Check,
  Truck,
  RefreshCcw,
  ShieldCheck,
  Leaf,
  Star,
  ChevronRight,
  Sparkles,
} from 'lucide-angular';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';
import { BottleSvgComponent } from '../../shared/components/bottle-svg/bottle-svg';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    LucideAngularModule,
    BottleSvgComponent,
    ProductCardComponent,
    RevealDirective,
  ],
  template: `
    @if (product()) {
      <div class="bg-cream-100 min-h-screen">
        <!-- Breadcrumb -->
        <div class="max-container px-4 sm:px-6 lg:px-8 py-4">
          <nav class="text-xs text-sage-700 flex items-center gap-2 flex-wrap">
            <a routerLink="/" class="hover:text-sage-900">Home</a>
            <lucide-icon [img]="ChevronIcon" [size]="12"></lucide-icon>
            <a routerLink="/shop" class="hover:text-sage-900">Shop</a>
            <lucide-icon [img]="ChevronIcon" [size]="12"></lucide-icon>
            <a [routerLink]="['/shop']" [queryParams]="{ cat: product()!.category }" class="hover:text-sage-900">
              {{ product()!.categoryLabel }}
            </a>
            <lucide-icon [img]="ChevronIcon" [size]="12"></lucide-icon>
            <span class="text-sage-900 font-medium truncate">{{ product()!.name }}</span>
          </nav>
        </div>

        <div class="max-container px-4 sm:px-6 lg:px-8 pb-16">
          <div class="grid gap-8 lg:grid-cols-2">
            <!-- Image -->
            <div
              [appReveal]="0"
              class="relative rounded-3xl bg-gradient-to-br from-sage-50 via-cream to-turmeric-50 overflow-hidden aspect-square lg:aspect-auto lg:h-[calc(100vh-10rem)] lg:sticky lg:top-28"
            >
              <div class="absolute inset-0 bg-leaf-pattern opacity-40"></div>
              <div class="absolute inset-0 flex items-center justify-center p-10">
                <div class="h-full w-full max-w-md">
                  <app-bottle-svg [product]="product()!" [animate]="true" />
                </div>
              </div>
              <div class="absolute top-6 left-6 flex flex-col gap-2">
                @if (product()!.bestseller) {
                  <span class="rounded-full bg-turmeric-500 px-3 py-1 text-xs font-bold text-sage-900">
                    ★ Bestseller
                  </span>
                }
                @if (product()!.new) {
                  <span class="rounded-full bg-terracotta px-3 py-1 text-xs font-bold text-cream">
                    NEW
                  </span>
                }
              </div>
            </div>

            <!-- Details -->
            <div class="space-y-6">
              <div [appReveal]="100">
                <span class="text-xs uppercase tracking-[0.2em] text-turmeric-700 font-semibold">
                  {{ product()!.categoryLabel }} · {{ product()!.code }}
                </span>
                <h1 class="mt-2 font-display text-4xl md:text-5xl font-bold text-sage-900">
                  {{ product()!.name }}
                </h1>
                <p class="mt-2 text-charcoal-light italic">{{ product()!.tagline }}</p>

                <div class="mt-4 flex items-center gap-3">
                  <div class="flex gap-0.5">
                    @for (i of [1, 2, 3, 4, 5]; track i) {
                      <lucide-icon [img]="StarIcon" [size]="16" class="text-turmeric-500 fill-turmeric-500"></lucide-icon>
                    }
                  </div>
                  <span class="text-sm text-charcoal-soft">4.9 · 1,284 reviews</span>
                </div>
              </div>

              <div [appReveal]="150" class="rounded-2xl bg-white shadow-soft p-6">
                <div class="flex items-baseline gap-3">
                  <span class="font-display text-4xl font-bold text-sage-900">₹{{ product()!.price }}</span>
                  @if (product()!.mrp > product()!.price) {
                    <span class="text-lg text-charcoal-soft line-through">₹{{ product()!.mrp }}</span>
                    <span class="rounded-full bg-sage-100 px-2 py-0.5 text-xs font-semibold text-sage-800">
                      {{ savings() }}% off
                    </span>
                  }
                </div>
                <div class="text-xs text-charcoal-soft mt-1">
                  Inclusive of all taxes · {{ product()!.quantity }}
                </div>

                <div class="mt-6 flex items-center gap-4">
                  <div class="flex items-center gap-2 rounded-full bg-sage-100 p-1">
                    <button
                      type="button"
                      (click)="dec()"
                      [disabled]="qty() === 1"
                      class="grid h-9 w-9 place-items-center rounded-full text-sage-800 hover:bg-white disabled:opacity-40 transition-colors"
                    >
                      <lucide-icon [img]="MinusIcon" [size]="16"></lucide-icon>
                    </button>
                    <span class="w-8 text-center font-display font-bold text-sage-900">{{ qty() }}</span>
                    <button
                      type="button"
                      (click)="inc()"
                      class="grid h-9 w-9 place-items-center rounded-full text-sage-800 hover:bg-white transition-colors"
                    >
                      <lucide-icon [img]="PlusIcon" [size]="16"></lucide-icon>
                    </button>
                  </div>
                  <button
                    type="button"
                    (click)="addToCart()"
                    class="btn-primary flex-1"
                    [class.bg-sage-600]="added()"
                    [class.text-cream]="added()"
                  >
                    @if (added()) {
                      <lucide-icon [img]="CheckIcon" [size]="18"></lucide-icon>
                      Added to cart
                    } @else {
                      <lucide-icon [img]="PlusIcon" [size]="18"></lucide-icon>
                      Add to cart · ₹{{ product()!.price * qty() }}
                    }
                  </button>
                </div>
              </div>

              <!-- Short desc -->
              <div [appReveal]="200">
                <p class="text-charcoal-light leading-relaxed">
                  {{ product()!.longDescription }}
                </p>
              </div>

              <!-- Benefits -->
              <div [appReveal]="250">
                <h3 class="font-display text-lg font-bold text-sage-900 mb-3 flex items-center gap-2">
                  <lucide-icon [img]="SparklesIcon" [size]="18" class="text-turmeric-600"></lucide-icon>
                  Key Benefits
                </h3>
                <ul class="space-y-2">
                  @for (b of product()!.benefits; track b) {
                    <li class="flex items-start gap-2 text-sm text-charcoal-light">
                      <lucide-icon [img]="CheckIcon" [size]="16" class="text-sage-600 mt-0.5 flex-shrink-0"></lucide-icon>
                      {{ b }}
                    </li>
                  }
                </ul>
              </div>

              <!-- Ingredients -->
              <div [appReveal]="300">
                <h3 class="font-display text-lg font-bold text-sage-900 mb-3 flex items-center gap-2">
                  <lucide-icon [img]="LeafIcon" [size]="18" class="text-sage-700"></lucide-icon>
                  Key Ingredients
                </h3>
                <div class="flex flex-wrap gap-2">
                  @for (i of product()!.ingredients; track i) {
                    <span class="chip">{{ i }}</span>
                  }
                </div>
              </div>

              <!-- Trust strip -->
              <div [appReveal]="350" class="grid grid-cols-3 gap-3 pt-6 border-t border-sage-100">
                <div class="text-center">
                  <div class="grid h-10 w-10 place-items-center rounded-xl bg-sage-100 text-sage-800 mx-auto mb-2">
                    <lucide-icon [img]="TruckIcon" [size]="18"></lucide-icon>
                  </div>
                  <div class="text-xs font-semibold text-sage-900">Free shipping</div>
                  <div class="text-[10px] text-charcoal-soft">Above ₹999</div>
                </div>
                <div class="text-center">
                  <div class="grid h-10 w-10 place-items-center rounded-xl bg-sage-100 text-sage-800 mx-auto mb-2">
                    <lucide-icon [img]="RefreshIcon" [size]="18"></lucide-icon>
                  </div>
                  <div class="text-xs font-semibold text-sage-900">Easy returns</div>
                  <div class="text-[10px] text-charcoal-soft">7-day policy</div>
                </div>
                <div class="text-center">
                  <div class="grid h-10 w-10 place-items-center rounded-xl bg-sage-100 text-sage-800 mx-auto mb-2">
                    <lucide-icon [img]="ShieldIcon" [size]="18"></lucide-icon>
                  </div>
                  <div class="text-xs font-semibold text-sage-900">FDSA certified</div>
                  <div class="text-[10px] text-charcoal-soft">100% authentic</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Related -->
          @if (related().length > 0) {
            <div class="mt-20">
              <h2 [appReveal]="0" class="font-display text-3xl md:text-4xl font-bold text-sage-900 mb-8">
                Pairs well with your ritual
              </h2>
              <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                @for (p of related(); track p.code; let i = $index) {
                  <div [appReveal]="i * 80">
                    <app-product-card [product]="p" />
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    } @else {
      <div class="max-container px-4 py-24 text-center">
        <h1 class="font-display text-3xl font-bold text-sage-900">Product not found</h1>
        <p class="mt-3 text-charcoal-soft">We couldn't find what you're looking for.</p>
        <a routerLink="/shop" class="btn-primary mt-6 inline-flex">Back to shop</a>
      </div>
    }
  `,
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);

  readonly product = signal<Product | undefined>(undefined);
  readonly qty = signal<number>(1);
  readonly added = signal(false);

  readonly related = computed(() => {
    const p = this.product();
    return p ? this.productService.related(p, 4) : [];
  });

  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly CheckIcon = Check;
  readonly TruckIcon = Truck;
  readonly RefreshIcon = RefreshCcw;
  readonly ShieldIcon = ShieldCheck;
  readonly LeafIcon = Leaf;
  readonly StarIcon = Star;
  readonly ChevronIcon = ChevronRight;
  readonly SparklesIcon = Sparkles;

  ngOnInit(): void {
    this.route.params.subscribe((p) => {
      const code = p['code'];
      const prod = this.productService.getByCode(code);
      this.product.set(prod);
      this.qty.set(1);
      window.scrollTo(0, 0);
    });
  }

  savings(): number {
    const p = this.product();
    if (!p || p.mrp <= p.price) return 0;
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  }

  inc(): void {
    this.qty.update((v) => Math.min(10, v + 1));
  }

  dec(): void {
    this.qty.update((v) => Math.max(1, v - 1));
  }

  addToCart(): void {
    const p = this.product();
    if (!p) return;
    this.cart.add(p, this.qty());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1800);
  }
}
