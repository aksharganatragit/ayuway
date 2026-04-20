import { Component, ChangeDetectionStrategy, input, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Plus, Check, Heart } from 'lucide-angular';
import { BottleSvgComponent } from '../bottle-svg/bottle-svg';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, BottleSvgComponent],
  template: `
    <article
      class="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-500 hover:shadow-hover hover:-translate-y-1"
    >
      <!-- Badges row -->
      <div class="absolute left-4 top-4 z-10 flex flex-col gap-1">
        <span
          class="rounded-full bg-sage-800/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-cream backdrop-blur"
        >
          {{ product().code }}
        </span>
        @if (product().bestseller) {
          <span
            class="rounded-full bg-turmeric-500 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-sage-900"
          >
            ★ Bestseller
          </span>
        }
        @if (product().new) {
          <span
            class="rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-cream"
          >
            NEW
          </span>
        }
      </div>

      <button
        type="button"
        (click)="toggleWishlist($event)"
        class="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-sage-700 shadow-soft backdrop-blur transition-all hover:bg-white hover:text-terracotta active:scale-95"
        [attr.aria-label]="wishlisted() ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <lucide-icon
          [img]="HeartIcon"
          [size]="18"
          [class.fill-terracotta]="wishlisted()"
          [class.text-terracotta]="wishlisted()"
        ></lucide-icon>
      </button>

      <!-- Bottle visual -->
      <a
        [routerLink]="['/product', product().code]"
        class="relative block aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-sage-50 via-cream to-turmeric-50 transition-all duration-500 group-hover:from-sage-100 group-hover:to-turmeric-100"
      >
        <div
          class="absolute inset-0 bg-leaf-pattern opacity-40 transition-opacity group-hover:opacity-60"
        ></div>
        <div class="absolute inset-0 flex items-center justify-center p-6">
          <div class="h-full w-full max-w-[180px] transition-transform duration-700 group-hover:scale-105">
            <app-bottle-svg [product]="product()" [animate]="false" />
          </div>
        </div>
        <div
          class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        ></div>
      </a>

      <!-- Body -->
      <div class="flex flex-1 flex-col p-5">
        <span class="text-xs uppercase tracking-wider text-sage-600">
          {{ product().categoryLabel }}
        </span>
        <a
          [routerLink]="['/product', product().code]"
          class="mt-1 font-display text-lg font-semibold leading-tight text-sage-900 transition-colors hover:text-sage-700"
        >
          {{ product().name }}
        </a>
        <p class="mt-1 text-xs text-charcoal-soft">{{ product().quantity }} · {{ product().tagline }}</p>

        <div class="mt-4 flex items-end justify-between">
          <div>
            <div class="flex items-baseline gap-2">
              <span class="font-display text-xl font-bold text-sage-900">₹{{ product().price }}</span>
              @if (product().mrp > product().price) {
                <span class="text-xs text-charcoal-soft line-through">₹{{ product().mrp }}</span>
              }
            </div>
            @if (product().mrp > product().price) {
              <span class="text-[10px] font-semibold text-terracotta-dark">
                {{ savings() }}% off
              </span>
            }
          </div>

          <button
            type="button"
            (click)="add($event)"
            class="group/btn relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-turmeric-500 px-4 py-2 text-sm font-semibold text-sage-900 shadow-soft transition-all duration-300 hover:bg-turmeric-400 hover:shadow-glow active:scale-95"
            [class.bg-sage-600]="added()"
            [class.text-cream]="added()"
          >
            @if (added()) {
              <lucide-icon [img]="CheckIcon" [size]="16"></lucide-icon>
              <span>Added</span>
            } @else {
              <lucide-icon
                [img]="PlusIcon"
                [size]="16"
                class="transition-transform group-hover/btn:rotate-90"
              ></lucide-icon>
              <span>ADD</span>
            }
          </button>
        </div>
      </div>
    </article>
  `,
})
export class ProductCardComponent {
  product = input.required<Product>();

  private readonly cart = inject(CartService);
  readonly added = signal(false);
  readonly wishlisted = signal(false);

  readonly PlusIcon = Plus;
  readonly CheckIcon = Check;
  readonly HeartIcon = Heart;

  savings(): number {
    const p = this.product();
    if (p.mrp <= p.price) return 0;
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  }

  add(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cart.add(this.product());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1500);
  }

  toggleWishlist(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.wishlisted.update((v) => !v);
  }
}
