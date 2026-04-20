import { Component, ChangeDetectionStrategy, inject, signal, HostListener, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import {
  LucideAngularModule,
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Leaf,
  ChevronDown,
  LogOut,
} from 'lucide-angular';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <header
      class="sticky top-0 z-40 w-full transition-all duration-300"
      [class.bg-cream-100]="!scrolled()"
      [class.bg-white]="scrolled()"
      [class.shadow-soft]="scrolled()"
    >
      <!-- Top announcement strip -->
      @if (!scrolled()) {
        <div
          class="bg-sage-800 text-cream text-center text-xs py-2 overflow-hidden"
        >
          <div class="animate-pulse-soft tracking-widest">
            ✨ FREE SHIPPING ON ORDERS ABOVE ₹999 · PURE AYURVEDA · CRUELTY-FREE ✨
          </div>
        </div>
      }

      <div class="max-container px-4 sm:px-6 lg:px-8">
        <nav class="flex items-center justify-between py-4">
          <!-- Logo -->
          <a routerLink="/" class="group flex items-center gap-2">
            <div
              class="grid h-10 w-10 place-items-center rounded-full bg-sage-700 text-cream transition-transform group-hover:scale-110 group-hover:rotate-12"
            >
              <lucide-icon [img]="LeafIcon" [size]="20"></lucide-icon>
            </div>
            <div class="flex flex-col leading-none">
              <span class="font-display text-2xl font-extrabold text-sage-900 tracking-tight">
                Ayuway<sup class="text-xs text-turmeric-600">®</sup>
              </span>
              <span class="text-[9px] uppercase tracking-[0.2em] text-sage-600">
                advance · superior · potency
              </span>
            </div>
          </a>

          <!-- Desktop Nav -->
          <ul class="hidden lg:flex items-center gap-1">
            @for (link of navLinks; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  routerLinkActive="bg-sage-100 text-sage-900"
                  [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                  class="relative rounded-full px-4 py-2 text-sm font-medium text-sage-700 transition-colors hover:bg-sage-100 hover:text-sage-900"
                >
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>

          <!-- Right actions -->
          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="toggleSearch()"
              class="hidden sm:grid h-10 w-10 place-items-center rounded-full text-sage-700 transition-all hover:bg-sage-100 hover:text-sage-900"
              aria-label="Search"
            >
              <lucide-icon [img]="SearchIcon" [size]="20"></lucide-icon>
            </button>

            @if (authenticated()) {
              <div class="relative">
                <button
                  type="button"
                  (click)="toggleAccountMenu()"
                  class="hidden sm:flex items-center gap-2 rounded-full bg-sage-100 px-3 py-2 text-sm font-medium text-sage-800 transition-all hover:bg-sage-200"
                >
                  <lucide-icon [img]="UserIcon" [size]="16"></lucide-icon>
                  <span class="max-w-[100px] truncate">{{ user()?.name }}</span>
                  <lucide-icon [img]="ChevronIcon" [size]="14"></lucide-icon>
                </button>
                @if (accountMenuOpen()) {
                  <div
                    class="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-white shadow-hover p-2 animate-fade-in"
                  >
                    <div class="px-3 py-2 border-b border-sage-100">
                      <p class="text-xs text-sage-600">Signed in as</p>
                      <p class="text-sm font-medium text-sage-900 truncate">{{ user()?.email }}</p>
                      @if (user()?.role === 'distributor') {
                        <p class="text-[10px] text-turmeric-700 font-semibold mt-1">
                          Distributor · {{ user()?.distributorId }}
                        </p>
                      }
                    </div>
                    @if (user()?.role === 'distributor') {
                      <a
                        routerLink="/distributor"
                        (click)="closeMenus()"
                        class="block px-3 py-2 text-sm rounded-xl hover:bg-sage-50 text-sage-800"
                      >
                        Distributor Dashboard
                      </a>
                    }
                    <a
                      routerLink="/checkout"
                      (click)="closeMenus()"
                      class="block px-3 py-2 text-sm rounded-xl hover:bg-sage-50 text-sage-800"
                    >
                      My Orders
                    </a>
                    <button
                      type="button"
                      (click)="logout()"
                      class="w-full text-left px-3 py-2 text-sm rounded-xl hover:bg-terracotta/10 text-terracotta-dark flex items-center gap-2"
                    >
                      <lucide-icon [img]="LogOutIcon" [size]="14"></lucide-icon>
                      Sign out
                    </button>
                  </div>
                }
              </div>
            } @else {
              <a
                routerLink="/login"
                class="hidden sm:inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-sage-700 transition-all hover:bg-sage-100 hover:text-sage-900"
              >
                <lucide-icon [img]="UserIcon" [size]="18"></lucide-icon>
                Sign in
              </a>
            }

            <button
              type="button"
              (click)="openCart()"
              class="relative grid h-10 w-10 place-items-center rounded-full bg-sage-700 text-cream transition-all hover:bg-sage-800 hover:shadow-glow hover:scale-105"
              aria-label="Cart"
            >
              <lucide-icon [img]="BagIcon" [size]="18"></lucide-icon>
              @if (cartCount() > 0) {
                <span
                  class="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-turmeric-500 text-[10px] font-bold text-sage-900 ring-2 ring-cream-100 animate-fade-in"
                >
                  {{ cartCount() }}
                </span>
              }
            </button>

            <button
              type="button"
              (click)="toggleMobile()"
              class="lg:hidden grid h-10 w-10 place-items-center rounded-full text-sage-700 hover:bg-sage-100"
              aria-label="Menu"
            >
              <lucide-icon [img]="mobileOpen() ? XIcon : MenuIcon" [size]="22"></lucide-icon>
            </button>
          </div>
        </nav>

        <!-- Search bar (expandable) -->
        @if (searchOpen()) {
          <div class="pb-4 animate-fade-in">
            <form (submit)="onSearch($event)" class="flex items-center gap-2 bg-white rounded-full shadow-soft px-5 py-3">
              <lucide-icon [img]="SearchIcon" [size]="20" class="text-sage-600"></lucide-icon>
              <input
                #searchInput
                type="text"
                placeholder="Search Ashwagandha, hair oil, Panchagavya..."
                class="flex-1 bg-transparent text-sage-900 placeholder:text-charcoal-soft focus:outline-none"
              />
              <button type="submit" class="text-xs font-semibold text-turmeric-700 uppercase tracking-wider">
                Search
              </button>
            </form>
          </div>
        }
      </div>

      <!-- Mobile menu -->
      @if (mobileOpen()) {
        <div class="lg:hidden bg-white border-t border-sage-100 animate-fade-in">
          <ul class="flex flex-col p-4 gap-1">
            @for (link of navLinks; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  (click)="closeMenus()"
                  routerLinkActive="bg-sage-100 text-sage-900"
                  [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                  class="block rounded-xl px-4 py-3 text-base font-medium text-sage-800 hover:bg-sage-50"
                >
                  {{ link.label }}
                </a>
              </li>
            }
            <li class="border-t border-sage-100 mt-2 pt-2">
              @if (authenticated()) {
                <a
                  routerLink="/distributor"
                  (click)="closeMenus()"
                  class="block rounded-xl px-4 py-3 text-base font-medium text-sage-800 hover:bg-sage-50"
                >
                  {{ user()?.role === 'distributor' ? 'Distributor Dashboard' : 'My Account' }}
                </a>
                <button
                  (click)="logout()"
                  class="w-full text-left rounded-xl px-4 py-3 text-base text-terracotta-dark"
                >
                  Sign out
                </button>
              } @else {
                <a
                  routerLink="/login"
                  (click)="closeMenus()"
                  class="block rounded-xl px-4 py-3 text-base font-medium text-sage-800 hover:bg-sage-50"
                >
                  Sign in / Register
                </a>
              }
            </li>
          </ul>
        </div>
      }
    </header>
  `,
})
export class HeaderComponent {
  private readonly cart = inject(CartService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly cartCount = this.cart.count;
  readonly user = this.auth.user;
  readonly authenticated = this.auth.isAuthenticated;

  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);
  readonly searchOpen = signal(false);
  readonly accountMenuOpen = signal(false);

  readonly LeafIcon = Leaf;
  readonly SearchIcon = Search;
  readonly UserIcon = User;
  readonly BagIcon = ShoppingBag;
  readonly MenuIcon = Menu;
  readonly XIcon = X;
  readonly ChevronIcon = ChevronDown;
  readonly LogOutIcon = LogOut;

  readonly navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/distributor', label: 'Partners' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  openCart(): void {
    this.cart.openDrawer();
  }

  toggleMobile(): void {
    this.mobileOpen.update((v) => !v);
    this.accountMenuOpen.set(false);
  }

  toggleSearch(): void {
    this.searchOpen.update((v) => !v);
  }

  toggleAccountMenu(): void {
    this.accountMenuOpen.update((v) => !v);
  }

  closeMenus(): void {
    this.mobileOpen.set(false);
    this.accountMenuOpen.set(false);
    this.searchOpen.set(false);
  }

  logout(): void {
    this.auth.logout();
    this.closeMenus();
    this.router.navigate(['/']);
  }

  onSearch(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const input = form.querySelector('input') as HTMLInputElement;
    const q = input.value.trim();
    this.searchOpen.set(false);
    this.router.navigate(['/shop'], { queryParams: q ? { q } : {} });
  }
}
