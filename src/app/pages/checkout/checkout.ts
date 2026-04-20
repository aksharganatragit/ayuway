import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ShieldCheck,
  CreditCard,
  Truck,
  Check,
  ArrowLeft,
  Sparkles,
  Wallet,
  Building,
} from 'lucide-angular';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { BottleSvgComponent } from '../../shared/components/bottle-svg/bottle-svg';

@Component({
  selector: 'app-checkout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, LucideAngularModule, BottleSvgComponent],
  template: `
    <div class="bg-cream-100 min-h-screen">
      <div class="max-container px-4 sm:px-6 lg:px-8 py-8">
        <a routerLink="/shop" class="inline-flex items-center gap-1 text-sm text-sage-700 hover:text-sage-900 mb-4">
          <lucide-icon [img]="BackIcon" [size]="14"></lucide-icon>
          Continue shopping
        </a>
        <h1 class="font-display text-3xl md:text-4xl font-bold text-sage-900">Checkout</h1>
        <p class="mt-1 text-sm text-charcoal-soft">
          Hi {{ auth.user()?.name }} · Review your order and complete payment.
        </p>

        @if (placed()) {
          <div class="mt-10 rounded-3xl bg-white shadow-card p-10 md:p-16 text-center max-w-2xl mx-auto animate-fade-up">
            <div class="h-20 w-20 rounded-full bg-sage-100 grid place-items-center mx-auto mb-4">
              <lucide-icon [img]="CheckIcon" [size]="40" class="text-sage-700"></lucide-icon>
            </div>
            <h2 class="font-display text-3xl font-bold text-sage-900">Order placed!</h2>
            <p class="mt-2 text-charcoal-light">
              Order <span class="font-mono font-semibold text-sage-900">{{ orderId() }}</span> is being prepared.
              A confirmation has been sent to <span class="font-semibold">{{ form.email }}</span>.
            </p>
            <div class="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
              <div class="rounded-2xl bg-cream-100 p-4">
                <lucide-icon [img]="TruckIcon" [size]="20" class="text-sage-700 mx-auto"></lucide-icon>
                <div class="mt-2 font-semibold text-sage-900">Dispatch in 24h</div>
                <div class="text-xs text-charcoal-soft">via BlueDart / Delhivery</div>
              </div>
              <div class="rounded-2xl bg-cream-100 p-4">
                <lucide-icon [img]="ShieldIcon" [size]="20" class="text-sage-700 mx-auto"></lucide-icon>
                <div class="mt-2 font-semibold text-sage-900">100% authentic</div>
                <div class="text-xs text-charcoal-soft">FDSA certified</div>
              </div>
              <div class="rounded-2xl bg-cream-100 p-4">
                <lucide-icon [img]="SparklesIcon" [size]="20" class="text-sage-700 mx-auto"></lucide-icon>
                <div class="mt-2 font-semibold text-sage-900">₹100 back</div>
                <div class="text-xs text-charcoal-soft">Loyalty points earned</div>
              </div>
            </div>
            <a routerLink="/shop" class="btn-primary mt-8 inline-flex">Continue shopping</a>
          </div>
        } @else {
          @if (cart.items().length === 0) {
            <div class="mt-10 rounded-3xl bg-white shadow-card p-16 text-center max-w-xl mx-auto">
              <h3 class="font-display text-xl font-bold text-sage-900">Your cart is empty</h3>
              <p class="mt-2 text-charcoal-soft">Add a few rituals before you check out.</p>
              <a routerLink="/shop" class="btn-primary mt-6 inline-flex">Browse products</a>
            </div>
          } @else {
            <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
              <!-- Form -->
              <form (submit)="placeOrder($event)" class="space-y-6">
                <!-- Shipping -->
                <div class="rounded-3xl bg-white shadow-card p-6 md:p-8">
                  <div class="flex items-center gap-3 mb-5">
                    <div class="grid h-10 w-10 place-items-center rounded-xl bg-sage-100 text-sage-800">
                      <lucide-icon [img]="TruckIcon" [size]="18"></lucide-icon>
                    </div>
                    <h2 class="font-display text-xl font-bold text-sage-900">Shipping Address</h2>
                  </div>
                  <div class="grid gap-4 md:grid-cols-2">
                    <div>
                      <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Full name</label>
                      <input [(ngModel)]="form.name" name="name" required class="input-field mt-1.5" placeholder="Ritesh Sharma" />
                    </div>
                    <div>
                      <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Phone</label>
                      <input [(ngModel)]="form.phone" name="phone" required class="input-field mt-1.5" placeholder="+91 98XXX XXXXX" />
                    </div>
                    <div class="md:col-span-2">
                      <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Email</label>
                      <input [(ngModel)]="form.email" name="email" type="email" required class="input-field mt-1.5" placeholder="you@email.com" />
                    </div>
                    <div class="md:col-span-2">
                      <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Address</label>
                      <input [(ngModel)]="form.address" name="address" required class="input-field mt-1.5" placeholder="Flat, building, street" />
                    </div>
                    <div>
                      <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">City</label>
                      <input [(ngModel)]="form.city" name="city" required class="input-field mt-1.5" placeholder="Mumbai" />
                    </div>
                    <div>
                      <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Pincode</label>
                      <input [(ngModel)]="form.pincode" name="pincode" required class="input-field mt-1.5" placeholder="400001" />
                    </div>
                  </div>
                </div>

                <!-- Payment -->
                <div class="rounded-3xl bg-white shadow-card p-6 md:p-8">
                  <div class="flex items-center gap-3 mb-5">
                    <div class="grid h-10 w-10 place-items-center rounded-xl bg-sage-100 text-sage-800">
                      <lucide-icon [img]="CardIcon" [size]="18"></lucide-icon>
                    </div>
                    <h2 class="font-display text-xl font-bold text-sage-900">Payment Method</h2>
                  </div>
                  <div class="space-y-3">
                    @for (p of payments; track p.id) {
                      <label
                        class="flex items-center gap-3 rounded-2xl border-2 p-4 cursor-pointer transition-all"
                        [class.border-sage-700]="payment() === p.id"
                        [class.bg-sage-50]="payment() === p.id"
                        [class.border-sage-100]="payment() !== p.id"
                      >
                        <input type="radio" name="payment" [value]="p.id" [checked]="payment() === p.id" (change)="payment.set(p.id)" class="text-sage-700 focus:ring-sage-500" />
                        <lucide-icon [img]="p.icon" [size]="20" class="text-sage-700"></lucide-icon>
                        <div class="flex-1">
                          <div class="font-semibold text-sage-900 text-sm">{{ p.label }}</div>
                          <div class="text-xs text-charcoal-soft">{{ p.hint }}</div>
                        </div>
                      </label>
                    }
                  </div>
                </div>

                <button type="submit" class="btn-primary w-full text-base">
                  Place order · ₹{{ finalTotal() }}
                  <lucide-icon [img]="CheckIcon" [size]="18"></lucide-icon>
                </button>
              </form>

              <!-- Summary -->
              <aside class="lg:sticky lg:top-24 lg:self-start">
                <div class="rounded-3xl bg-white shadow-card p-6 md:p-8 space-y-4">
                  <h2 class="font-display text-xl font-bold text-sage-900">Order Summary</h2>
                  <div class="divide-y divide-sage-100">
                    @for (item of cart.items(); track item.product.code) {
                      <div class="flex gap-3 py-3">
                        <div class="h-20 w-16 rounded-xl bg-gradient-to-br from-sage-50 to-turmeric-50 grid place-items-center p-1 flex-shrink-0">
                          <app-bottle-svg [product]="item.product" [animate]="false" />
                        </div>
                        <div class="flex-1 min-w-0">
                          <p class="text-sm font-semibold text-sage-900 truncate">{{ item.product.name }}</p>
                          <p class="text-xs text-charcoal-soft">Qty {{ item.qty }} · {{ item.product.quantity }}</p>
                          <p class="text-sm font-semibold text-sage-900 mt-1">₹{{ item.product.price * item.qty }}</p>
                        </div>
                      </div>
                    }
                  </div>

                  <div class="space-y-2 pt-3 border-t border-sage-100 text-sm">
                    <div class="flex justify-between text-charcoal-light">
                      <span>Subtotal</span>
                      <span>₹{{ cart.subtotal() }}</span>
                    </div>
                    @if (cart.savings() > 0) {
                      <div class="flex justify-between text-sage-700">
                        <span>Discount</span>
                        <span>− ₹{{ cart.savings() }}</span>
                      </div>
                    }
                    <div class="flex justify-between text-charcoal-light">
                      <span>Shipping</span>
                      <span>{{ shipping() === 0 ? 'Free' : '₹' + shipping() }}</span>
                    </div>
                    <div class="flex justify-between text-charcoal-light">
                      <span>GST (18%)</span>
                      <span>₹{{ gst() }}</span>
                    </div>
                    <div class="flex items-baseline justify-between border-t border-sage-100 pt-3 mt-2">
                      <span class="font-display font-bold text-sage-900">Total</span>
                      <span class="font-display text-2xl font-bold text-sage-900">₹{{ finalTotal() }}</span>
                    </div>
                  </div>

                  <div class="rounded-xl bg-sage-50 px-3 py-2 text-[11px] text-sage-800 flex items-center gap-2">
                    <lucide-icon [img]="ShieldIcon" [size]="14"></lucide-icon>
                    Secure checkout · SSL encrypted
                  </div>
                </div>
              </aside>
            </div>
          }
        }
      </div>
    </div>
  `,
})
export class CheckoutComponent {
  readonly cart = inject(CartService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly payment = signal<string>('upi');
  readonly placed = signal(false);
  readonly orderId = signal<string>('');

  form = {
    name: this.auth.user()?.name ?? '',
    phone: '',
    email: this.auth.user()?.email ?? '',
    address: '',
    city: '',
    pincode: '',
  };

  readonly BackIcon = ArrowLeft;
  readonly TruckIcon = Truck;
  readonly CardIcon = CreditCard;
  readonly CheckIcon = Check;
  readonly ShieldIcon = ShieldCheck;
  readonly SparklesIcon = Sparkles;

  readonly payments = [
    { id: 'upi', label: 'UPI / GPay / PhonePe', hint: 'Pay instantly · No fee', icon: Wallet },
    { id: 'card', label: 'Credit / Debit Card', hint: 'Visa, Mastercard, Rupay', icon: CreditCard },
    { id: 'netbanking', label: 'Net Banking', hint: 'All major banks', icon: Building },
    { id: 'cod', label: 'Cash on Delivery', hint: '₹49 handling charge', icon: Wallet },
  ];

  shipping(): number {
    return this.cart.subtotal() >= 999 ? 0 : 79;
  }

  gst(): number {
    return Math.round(this.cart.subtotal() * 0.18);
  }

  finalTotal(): number {
    const cod = this.payment() === 'cod' ? 49 : 0;
    return this.cart.subtotal() + this.shipping() + this.gst() + cod;
  }

  placeOrder(event: Event): void {
    event.preventDefault();
    const id =
      'AYU' +
      Date.now().toString(36).toUpperCase().slice(-6) +
      Math.floor(Math.random() * 100)
        .toString()
        .padStart(2, '0');
    this.orderId.set(id);
    this.placed.set(true);
    this.cart.clear();
    window.scrollTo(0, 0);
  }
}
