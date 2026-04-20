import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  LucideAngularModule,
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
} from 'lucide-angular';
import { CartService } from '../../../core/services/cart.service';
import { BottleSvgComponent } from '../bottle-svg/bottle-svg';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, BottleSvgComponent],
  template: `
    @if (cart.isOpen()) {
      <!-- backdrop -->
      <div
        class="fixed inset-0 z-50 bg-sage-900/40 backdrop-blur-sm animate-fade-in"
        (click)="cart.closeDrawer()"
      ></div>

      <!-- drawer -->
      <aside
        class="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-cream-50 shadow-hover flex flex-col animate-slide-in-right"
      >
        <!-- header -->
        <div class="flex items-center justify-between p-6 border-b border-sage-100 bg-white">
          <div class="flex items-center gap-3">
            <div class="grid h-10 w-10 place-items-center rounded-full bg-sage-100 text-sage-800">
              <lucide-icon [img]="BagIcon" [size]="20"></lucide-icon>
            </div>
            <div>
              <h3 class="font-display text-lg font-bold text-sage-900">Your Cart</h3>
              <p class="text-xs text-charcoal-soft">{{ cart.count() }} item{{ cart.count() === 1 ? '' : 's' }}</p>
            </div>
          </div>
          <button
            type="button"
            (click)="cart.closeDrawer()"
            class="grid h-10 w-10 place-items-center rounded-full text-sage-700 hover:bg-sage-100"
            aria-label="Close cart"
          >
            <lucide-icon [img]="XIcon" [size]="22"></lucide-icon>
          </button>
        </div>

        <!-- items -->
        @if (cart.items().length === 0) {
          <div class="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div class="h-28 w-28 rounded-full bg-sage-100 grid place-items-center mb-4 animate-float">
              <lucide-icon [img]="BagIcon" [size]="48" class="text-sage-500"></lucide-icon>
            </div>
            <h4 class="font-display text-lg font-semibold text-sage-900">Your cart is empty</h4>
            <p class="text-sm text-charcoal-soft mt-1 mb-6">
              Start your wellness journey — add a ritual.
            </p>
            <button
              type="button"
              (click)="goShop()"
              class="btn-primary"
            >
              Browse products
              <lucide-icon [img]="ArrowIcon" [size]="16"></lucide-icon>
            </button>
          </div>
        } @else {
          <div class="flex-1 overflow-y-auto p-4 space-y-3">
            @for (item of cart.items(); track item.product.code) {
              <div
                class="flex gap-3 rounded-2xl bg-white p-3 shadow-soft transition-all hover:shadow-card animate-fade-in"
              >
                <div
                  class="h-24 w-20 rounded-xl bg-gradient-to-br from-sage-50 to-turmeric-50 grid place-items-center p-2 flex-shrink-0"
                >
                  <app-bottle-svg [product]="item.product" [animate]="false" />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <p class="font-display text-sm font-semibold text-sage-900 truncate">
                        {{ item.product.name }}
                      </p>
                      <p class="text-xs text-charcoal-soft">
                        {{ item.product.code }} · {{ item.product.quantity }}
                      </p>
                    </div>
                    <button
                      type="button"
                      (click)="cart.remove(item.product.code)"
                      class="text-charcoal-soft hover:text-terracotta transition-colors"
                      aria-label="Remove"
                    >
                      <lucide-icon [img]="TrashIcon" [size]="16"></lucide-icon>
                    </button>
                  </div>

                  <div class="mt-2 flex items-center justify-between">
                    <div class="flex items-center gap-1 rounded-full bg-sage-100 p-0.5">
                      <button
                        type="button"
                        (click)="cart.decrement(item.product.code)"
                        class="grid h-7 w-7 place-items-center rounded-full text-sage-800 hover:bg-white transition-colors"
                      >
                        <lucide-icon [img]="MinusIcon" [size]="14"></lucide-icon>
                      </button>
                      <span class="w-6 text-center font-display text-sm font-semibold text-sage-900">
                        {{ item.qty }}
                      </span>
                      <button
                        type="button"
                        (click)="cart.increment(item.product.code)"
                        class="grid h-7 w-7 place-items-center rounded-full text-sage-800 hover:bg-white transition-colors"
                      >
                        <lucide-icon [img]="PlusIcon" [size]="14"></lucide-icon>
                      </button>
                    </div>
                    <div class="text-right">
                      <p class="font-display text-sm font-bold text-sage-900">
                        ₹{{ item.product.price * item.qty }}
                      </p>
                      @if (item.product.mrp > item.product.price) {
                        <p class="text-[10px] text-charcoal-soft line-through">
                          ₹{{ item.product.mrp * item.qty }}
                        </p>
                      }
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- summary -->
          <div class="border-t border-sage-100 bg-white p-6 space-y-4">
            @if (cart.savings() > 0) {
              <div class="rounded-xl bg-sage-100 px-3 py-2 text-xs text-sage-800 font-medium text-center">
                You're saving ₹{{ cart.savings() }} on this order ✨
              </div>
            }
            <div class="flex items-center justify-between">
              <span class="text-sm text-charcoal-soft">Subtotal</span>
              <span class="font-display text-2xl font-bold text-sage-900">
                ₹{{ cart.subtotal() }}
              </span>
            </div>
            <div class="text-[11px] text-charcoal-soft">
              Shipping and taxes calculated at checkout.
            </div>
            <button
              type="button"
              (click)="checkout()"
              class="btn-primary w-full text-base"
            >
              Checkout
              <lucide-icon [img]="ArrowIcon" [size]="18"></lucide-icon>
            </button>
            <button
              type="button"
              (click)="cart.closeDrawer()"
              class="w-full text-center text-xs font-medium text-sage-700 hover:text-sage-900"
            >
              Continue shopping
            </button>
          </div>
        }
      </aside>
    }
  `,
})
export class CartDrawerComponent {
  readonly cart = inject(CartService);
  private readonly router = inject(Router);

  readonly XIcon = X;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly TrashIcon = Trash2;
  readonly BagIcon = ShoppingBag;
  readonly ArrowIcon = ArrowRight;

  goShop(): void {
    this.cart.closeDrawer();
    this.router.navigate(['/shop']);
  }

  checkout(): void {
    this.cart.closeDrawer();
    this.router.navigate(['/checkout']);
  }
}
