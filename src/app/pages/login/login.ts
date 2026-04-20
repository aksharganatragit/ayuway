import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Leaf,
  Mail,
  Lock,
  User,
  Store,
  ShoppingBag,
  ArrowRight,
  Eye,
  EyeOff,
} from 'lucide-angular';
import { AuthService, UserRole } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, LucideAngularModule],
  template: `
    <section class="min-h-screen grid lg:grid-cols-2 gradient-hero">
      <!-- Left decorative side -->
      <div class="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-sage-900 text-cream">
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-turmeric-500 via-sage-400 to-terracotta"></div>
        <div class="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-turmeric-500/20 blur-3xl"></div>
        <div class="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-sage-500/20 blur-3xl"></div>

        <div class="relative">
          <a routerLink="/" class="flex items-center gap-3">
            <div class="grid h-11 w-11 place-items-center rounded-full bg-turmeric-500 text-sage-900">
              <lucide-icon [img]="LeafIcon" [size]="22"></lucide-icon>
            </div>
            <span class="font-display text-2xl font-extrabold">Ayuway<sup class="text-sm">®</sup></span>
          </a>
        </div>

        <div class="relative space-y-6">
          <h2 class="font-display text-4xl xl:text-5xl font-bold leading-tight">
            Welcome back to the ritual.
          </h2>
          <p class="text-cream/80 leading-relaxed max-w-md">
            Sign in to track orders, save your wishlist, and unlock exclusive distributor tools.
          </p>
          <div class="flex items-center gap-4 pt-4">
            <div class="flex -space-x-2">
              @for (i of [1, 2, 3, 4]; track i) {
                <div class="h-10 w-10 rounded-full bg-turmeric-400 ring-2 ring-sage-900 grid place-items-center text-sage-900 font-bold text-xs">
                  {{ ['SP', 'RK', 'NJ', 'AM'][i - 1] }}
                </div>
              }
            </div>
            <div class="text-sm">
              <div class="font-semibold text-cream">12,000+ happy customers</div>
              <div class="text-cream/60 text-xs">across India</div>
            </div>
          </div>
        </div>

        <div class="relative text-xs text-cream/50">
          © {{ year }} Ayuway Pvt Ltd. Pure Ayurveda, modern care.
        </div>
      </div>

      <!-- Right form side -->
      <div class="flex items-center justify-center p-6 md:p-12">
        <div class="w-full max-w-md">
          <a routerLink="/" class="lg:hidden flex items-center gap-2 mb-8">
            <div class="grid h-10 w-10 place-items-center rounded-full bg-sage-700 text-cream">
              <lucide-icon [img]="LeafIcon" [size]="20"></lucide-icon>
            </div>
            <span class="font-display text-2xl font-extrabold text-sage-900">Ayuway<sup class="text-xs text-turmeric-600">®</sup></span>
          </a>

          <div class="rounded-3xl bg-white shadow-card p-8 md:p-10 animate-fade-up">
            <h1 class="font-display text-3xl font-bold text-sage-900">
              {{ mode() === 'signup' ? 'Create your account' : 'Sign in' }}
            </h1>
            <p class="mt-2 text-sm text-charcoal-soft">
              {{ mode() === 'signup' ? 'Begin your wellness journey with Ayuway.' : 'Continue your Ayuway ritual.' }}
            </p>

            <!-- Role tabs -->
            <div class="mt-6 grid grid-cols-2 gap-2 rounded-full bg-sage-100 p-1">
              <button
                type="button"
                (click)="setRole('customer')"
                [class.bg-white]="role() === 'customer'"
                [class.shadow-soft]="role() === 'customer'"
                [class.text-sage-900]="role() === 'customer'"
                class="flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-sage-700 transition-all"
              >
                <lucide-icon [img]="BagIcon" [size]="16"></lucide-icon>
                Customer
              </button>
              <button
                type="button"
                (click)="setRole('distributor')"
                [class.bg-white]="role() === 'distributor'"
                [class.shadow-soft]="role() === 'distributor'"
                [class.text-sage-900]="role() === 'distributor'"
                class="flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-sage-700 transition-all"
              >
                <lucide-icon [img]="StoreIcon" [size]="16"></lucide-icon>
                Distributor
              </button>
            </div>

            @if (error()) {
              <div class="mt-4 rounded-xl bg-terracotta/10 text-terracotta-dark text-sm p-3">
                {{ error() }}
              </div>
            }

            <form (submit)="submit($event)" class="mt-6 space-y-4">
              @if (mode() === 'signup') {
                <div>
                  <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Full name</label>
                  <div class="relative mt-1.5">
                    <lucide-icon [img]="UserIcon" [size]="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-sage-600"></lucide-icon>
                    <input [(ngModel)]="form.name" name="name" required class="input-field pl-10" placeholder="Ritesh Sharma" />
                  </div>
                </div>
              }
              <div>
                <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Email</label>
                <div class="relative mt-1.5">
                  <lucide-icon [img]="MailIcon" [size]="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-sage-600"></lucide-icon>
                  <input [(ngModel)]="form.email" name="email" type="email" required class="input-field pl-10" placeholder="you@email.com" />
                </div>
              </div>
              <div>
                <label class="text-xs font-semibold text-sage-700 uppercase tracking-wider">Password</label>
                <div class="relative mt-1.5">
                  <lucide-icon [img]="LockIcon" [size]="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-sage-600"></lucide-icon>
                  <input
                    [(ngModel)]="form.password"
                    name="password"
                    [type]="showPassword() ? 'text' : 'password'"
                    required
                    minlength="4"
                    class="input-field pl-10 pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    (click)="togglePw()"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-sage-600 hover:text-sage-800"
                    [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
                  >
                    <lucide-icon [img]="showPassword() ? EyeOffIcon : EyeIcon" [size]="18"></lucide-icon>
                  </button>
                </div>
              </div>

              @if (mode() === 'login') {
                <div class="flex items-center justify-between text-sm">
                  <label class="flex items-center gap-2 text-charcoal-light cursor-pointer">
                    <input type="checkbox" class="rounded text-sage-600 focus:ring-sage-500" />
                    Remember me
                  </label>
                  <a href="#" class="text-sage-700 hover:text-sage-900 font-medium">Forgot?</a>
                </div>
              }

              <button type="submit" class="btn-primary w-full text-base">
                {{ mode() === 'signup' ? 'Create account' : 'Sign in' }}
                <lucide-icon [img]="ArrowIcon" [size]="18"></lucide-icon>
              </button>

              <div class="text-center text-xs text-charcoal-soft">
                This is a dummy login. Any email + password will work.
              </div>
            </form>

            <div class="mt-6 text-center text-sm text-charcoal-light">
              @if (mode() === 'login') {
                New to Ayuway?
                <button type="button" (click)="setMode('signup')" class="font-semibold text-sage-800 hover:text-sage-900">
                  Create an account
                </button>
              } @else {
                Already have an account?
                <button type="button" (click)="setMode('login')" class="font-semibold text-sage-800 hover:text-sage-900">
                  Sign in
                </button>
              }
            </div>
          </div>

          @if (role() === 'distributor') {
            <div class="mt-4 rounded-2xl bg-turmeric-100 border border-turmeric-300 p-4 animate-fade-in">
              <div class="flex items-start gap-3">
                <lucide-icon [img]="StoreIcon" [size]="18" class="text-turmeric-700 mt-0.5"></lucide-icon>
                <div class="text-sm">
                  <div class="font-semibold text-sage-900">Distributor access</div>
                  <div class="text-xs text-charcoal-light mt-1">
                    You'll get a Distributor ID on sign up. Access the partner dashboard to
                    manage orders, commissions, and downline.
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class LoginComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly mode = signal<'login' | 'signup'>('login');
  readonly role = signal<UserRole>('customer');
  readonly showPassword = signal(false);
  readonly error = signal<string | null>(null);
  readonly year = new Date().getFullYear();

  form = { name: '', email: '', password: '' };

  readonly LeafIcon = Leaf;
  readonly MailIcon = Mail;
  readonly LockIcon = Lock;
  readonly UserIcon = User;
  readonly BagIcon = ShoppingBag;
  readonly StoreIcon = Store;
  readonly ArrowIcon = ArrowRight;
  readonly EyeIcon = Eye;
  readonly EyeOffIcon = EyeOff;

  ngOnInit(): void {
    this.route.queryParams.subscribe((p) => {
      if (p['role'] === 'distributor') this.role.set('distributor');
    });
  }

  setRole(r: UserRole): void {
    this.role.set(r);
  }

  setMode(m: 'login' | 'signup'): void {
    this.mode.set(m);
    this.error.set(null);
  }

  togglePw(): void {
    this.showPassword.update((v) => !v);
  }

  submit(event: Event): void {
    event.preventDefault();
    this.error.set(null);
    if (!this.form.email || !this.form.password) {
      this.error.set('Please fill email and password.');
      return;
    }
    this.auth.login(this.form.email, this.form.password, this.role());
    const redirect = this.route.snapshot.queryParamMap.get('redirect');
    if (this.role() === 'distributor' && !redirect) {
      this.router.navigate(['/distributor']);
    } else {
      this.router.navigate([redirect || '/']);
    }
  }
}
