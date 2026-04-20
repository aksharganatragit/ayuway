import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  TrendingUp,
  Users,
  Wallet,
  Package,
  ArrowUpRight,
  Download,
  Bell,
  Award,
  Sparkles,
  Store,
  ArrowRight,
} from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';
import { ProductService } from '../../core/services/product.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { BottleSvgComponent } from '../../shared/components/bottle-svg/bottle-svg';

@Component({
  selector: 'app-distributor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, RevealDirective, BottleSvgComponent],
  template: `
    @if (!auth.isDistributor()) {
      <!-- ========== PARTNER LANDING ========== -->
      <section class="relative gradient-hero py-20 md:py-28 overflow-hidden">
        <div class="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-turmeric-200/50 blur-3xl"></div>
        <div class="max-container px-4 sm:px-6 lg:px-8 relative">
          <div class="grid gap-12 lg:grid-cols-2 items-center">
            <div [appReveal]="0">
              <span class="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-medium text-sage-800 shadow-soft mb-6">
                <lucide-icon [img]="StoreIcon" [size]="14" class="text-turmeric-600"></lucide-icon>
                Become an Ayuway partner
              </span>
              <h1 class="font-display text-5xl md:text-6xl font-extrabold text-sage-900 text-balance leading-tight">
                Grow your business with
                <span class="text-turmeric-600">authentic Ayurveda.</span>
              </h1>
              <p class="mt-6 text-lg text-charcoal-light leading-relaxed">
                Partner with Ayuway as a distributor — unlock wholesale pricing, marketing support,
                a dedicated dashboard, and recurring commissions.
              </p>
              <div class="mt-8 flex flex-col sm:flex-row gap-3">
                <a routerLink="/login" [queryParams]="{ role: 'distributor' }" class="btn-primary">
                  Apply as distributor
                  <lucide-icon [img]="ArrowIcon" [size]="18"></lucide-icon>
                </a>
                <a routerLink="/contact" class="btn-secondary">Talk to us</a>
              </div>
            </div>

            <div [appReveal]="200" class="grid grid-cols-2 gap-4">
              @for (stat of partnerStats; track stat.label) {
                <div class="rounded-2xl bg-white/80 backdrop-blur shadow-soft p-6">
                  <div class="grid h-10 w-10 place-items-center rounded-xl bg-sage-100 text-sage-800 mb-3">
                    <lucide-icon [img]="stat.icon" [size]="18"></lucide-icon>
                  </div>
                  <div class="font-display text-3xl font-bold text-sage-900">{{ stat.value }}</div>
                  <div class="text-xs text-charcoal-soft">{{ stat.label }}</div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="max-container px-4 sm:px-6 lg:px-8">
          <div [appReveal]="0" class="max-w-2xl mx-auto text-center mb-12">
            <h2 class="font-display text-4xl md:text-5xl font-bold text-sage-900">
              What you get.
            </h2>
          </div>
          <div class="grid gap-6 md:grid-cols-3">
            @for (perk of perks; track perk.title; let i = $index) {
              <div [appReveal]="i * 100" class="rounded-3xl bg-cream-100 p-8 transition-all hover:shadow-card hover:-translate-y-1">
                <div class="inline-grid h-14 w-14 place-items-center rounded-2xl bg-sage-800 text-cream">
                  <lucide-icon [img]="perk.icon" [size]="22"></lucide-icon>
                </div>
                <h3 class="mt-5 font-display text-xl font-bold text-sage-900">{{ perk.title }}</h3>
                <p class="mt-2 text-sm text-charcoal-light leading-relaxed">{{ perk.copy }}</p>
              </div>
            }
          </div>
        </div>
      </section>
    } @else {
      <!-- ========== DISTRIBUTOR DASHBOARD ========== -->
      <section class="bg-cream-100 min-h-screen">
        <!-- Header strip -->
        <div class="bg-sage-900 text-cream">
          <div class="max-container px-4 sm:px-6 lg:px-8 py-8">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span class="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1 text-xs font-medium text-turmeric-300 mb-2">
                  <lucide-icon [img]="SparklesIcon" [size]="12"></lucide-icon>
                  Partner Dashboard
                </span>
                <h1 class="font-display text-3xl md:text-4xl font-bold">
                  Welcome back, {{ auth.user()?.name }}.
                </h1>
                <p class="text-cream/70 text-sm mt-1">
                  Distributor ID: <span class="font-mono text-turmeric-300">{{ auth.user()?.distributorId }}</span>
                </p>
              </div>
              <div class="flex items-center gap-2">
                <button class="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-all">
                  <lucide-icon [img]="BellIcon" [size]="18"></lucide-icon>
                </button>
                <button class="inline-flex items-center gap-2 rounded-full bg-turmeric-500 text-sage-900 px-4 py-2 font-semibold text-sm hover:bg-turmeric-400 transition-all">
                  <lucide-icon [img]="DownloadIcon" [size]="16"></lucide-icon>
                  Download report
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="max-container px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <!-- KPI Grid -->
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (kpi of kpis; track kpi.label; let i = $index) {
              <div [appReveal]="i * 60" class="rounded-2xl bg-white shadow-soft p-5 transition-all hover:shadow-card">
                <div class="flex items-center justify-between">
                  <div class="grid h-10 w-10 place-items-center rounded-xl" [style.background-color]="kpi.bg">
                    <lucide-icon [img]="kpi.icon" [size]="18" [style.color]="kpi.color"></lucide-icon>
                  </div>
                  <span class="text-xs font-semibold text-sage-700 inline-flex items-center gap-0.5">
                    <lucide-icon [img]="UpRightIcon" [size]="12"></lucide-icon>
                    +{{ kpi.growth }}%
                  </span>
                </div>
                <div class="mt-4 font-display text-3xl font-bold text-sage-900">{{ kpi.value }}</div>
                <div class="text-xs text-charcoal-soft">{{ kpi.label }}</div>
              </div>
            }
          </div>

          <!-- Chart + Activity -->
          <div class="grid gap-6 lg:grid-cols-[1fr_360px]">
            <!-- Chart card -->
            <div [appReveal]="0" class="rounded-3xl bg-white shadow-soft p-6">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <h3 class="font-display text-lg font-bold text-sage-900">Sales trend</h3>
                  <p class="text-xs text-charcoal-soft">Last 6 months · Monthly</p>
                </div>
                <div class="flex gap-1 rounded-full bg-sage-50 p-1 text-xs">
                  <button class="rounded-full bg-white shadow-soft px-3 py-1 font-medium text-sage-900">6M</button>
                  <button class="rounded-full px-3 py-1 font-medium text-sage-700">1Y</button>
                  <button class="rounded-full px-3 py-1 font-medium text-sage-700">All</button>
                </div>
              </div>

              <!-- SVG bar chart -->
              <div class="relative h-56">
                <svg viewBox="0 0 600 200" class="w-full h-full">
                  <defs>
                    <linearGradient id="barGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#7BA568" />
                      <stop offset="100%" stop-color="#476B3B" />
                    </linearGradient>
                  </defs>
                  @for (bar of chartBars; track $index) {
                    <g class="group">
                      <rect
                        [attr.x]="bar.x"
                        [attr.y]="200 - bar.h"
                        width="50"
                        [attr.height]="bar.h"
                        rx="8"
                        fill="url(#barGrad)"
                        class="transition-all duration-500"
                      />
                      <text
                        [attr.x]="bar.x + 25"
                        [attr.y]="195 - bar.h"
                        text-anchor="middle"
                        font-size="10"
                        fill="#3E5C3A"
                        font-weight="600"
                      >
                        {{ bar.value }}k
                      </text>
                      <text
                        [attr.x]="bar.x + 25"
                        y="220"
                        text-anchor="middle"
                        font-size="11"
                        fill="#5A615C"
                      >
                        {{ bar.label }}
                      </text>
                    </g>
                  }
                </svg>
              </div>
            </div>

            <!-- Recent activity -->
            <div [appReveal]="100" class="rounded-3xl bg-white shadow-soft p-6">
              <h3 class="font-display text-lg font-bold text-sage-900 mb-4">Recent activity</h3>
              <ul class="space-y-3">
                @for (a of activity; track a.id) {
                  <li class="flex items-start gap-3">
                    <div class="grid h-8 w-8 place-items-center rounded-full bg-sage-100 text-sage-800 flex-shrink-0 mt-0.5">
                      <lucide-icon [img]="a.icon" [size]="14"></lucide-icon>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm text-sage-900">{{ a.text }}</p>
                      <p class="text-xs text-charcoal-soft">{{ a.time }}</p>
                    </div>
                    @if (a.amount) {
                      <span class="text-sm font-semibold text-sage-700">{{ a.amount }}</span>
                    }
                  </li>
                }
              </ul>
              <button class="mt-4 w-full text-sm font-semibold text-sage-700 hover:text-sage-900">
                View all activity →
              </button>
            </div>
          </div>

          <!-- Top products -->
          <div [appReveal]="0" class="rounded-3xl bg-white shadow-soft p-6">
            <div class="flex items-center justify-between mb-6">
              <div>
                <h3 class="font-display text-lg font-bold text-sage-900">Your top products</h3>
                <p class="text-xs text-charcoal-soft">Sorted by units moved this month</p>
              </div>
              <a routerLink="/shop" class="text-sm font-semibold text-sage-700 hover:text-sage-900">
                Browse catalog →
              </a>
            </div>
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              @for (p of topProducts(); track p.code) {
                <div class="rounded-2xl border border-sage-100 p-4 transition-all hover:shadow-card">
                  <div class="h-28 w-full rounded-xl bg-gradient-to-br from-sage-50 to-turmeric-50 grid place-items-center mb-3">
                    <div class="h-full w-auto p-2">
                      <app-bottle-svg [product]="p" [animate]="false" />
                    </div>
                  </div>
                  <div class="text-[10px] font-mono text-sage-600">{{ p.code }}</div>
                  <div class="font-display text-sm font-semibold text-sage-900 truncate">{{ p.name }}</div>
                  <div class="mt-2 flex items-center justify-between text-xs">
                    <span class="text-charcoal-soft">Wholesale</span>
                    <span class="font-semibold text-sage-800">₹{{ wholesale(p.price) }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>
    }
  `,
})
export class DistributorComponent {
  readonly auth = inject(AuthService);
  private readonly productService = inject(ProductService);

  readonly topProducts = computed(() => this.productService.products().slice(0, 4));

  readonly StoreIcon = Store;
  readonly ArrowIcon = ArrowRight;
  readonly SparklesIcon = Sparkles;
  readonly BellIcon = Bell;
  readonly DownloadIcon = Download;
  readonly UpRightIcon = ArrowUpRight;

  readonly partnerStats = [
    { icon: TrendingUp, value: '3×', label: 'Avg partner revenue growth year 1' },
    { icon: Users, value: '280+', label: 'Active distributors across India' },
    { icon: Wallet, value: '30%', label: 'Typical wholesale margin' },
    { icon: Award, value: '24/7', label: 'Dedicated partner support' },
  ];

  readonly perks = [
    { icon: Wallet, title: 'Wholesale margins', copy: 'Unlock 25-35% margins across our catalog, with volume bonuses on top.' },
    { icon: Package, title: 'Zero inventory risk', copy: 'Flexible MOQs, auto-restock, and no-questions-asked buyback on slow-movers.' },
    { icon: TrendingUp, title: 'Marketing kit', copy: 'Ready-to-post creative, regional campaigns, and co-branded launches.' },
  ];

  readonly kpis = [
    { icon: TrendingUp, label: 'Total sales (MTD)', value: '₹2.4L', growth: 18, bg: '#E9F1E3', color: '#3E5C3A' },
    { icon: Package, label: 'Units moved', value: '342', growth: 12, bg: '#FCF1D2', color: '#B28A2E' },
    { icon: Wallet, label: 'Commission earned', value: '₹72k', growth: 22, bg: '#FDE5DB', color: '#A45E42' },
    { icon: Users, label: 'Downline active', value: '14', growth: 8, bg: '#D4E4C9', color: '#476B3B' },
  ];

  readonly chartBars = [
    { x: 30, h: 60, label: 'Nov', value: 48 },
    { x: 120, h: 90, label: 'Dec', value: 72 },
    { x: 210, h: 75, label: 'Jan', value: 60 },
    { x: 300, h: 120, label: 'Feb', value: 96 },
    { x: 390, h: 140, label: 'Mar', value: 112 },
    { x: 480, h: 165, label: 'Apr', value: 132 },
  ];

  readonly activity = [
    { id: 1, icon: Package, text: 'New order #AYU4F7A from downline', time: '5 min ago', amount: '₹2,499' },
    { id: 2, icon: Wallet, text: 'Commission credited for March', time: '1 hour ago', amount: '₹18,200' },
    { id: 3, icon: Users, text: 'Priya J. joined your network', time: '3 hours ago', amount: null },
    { id: 4, icon: TrendingUp, text: 'Reached 100-unit milestone', time: 'Yesterday', amount: null },
    { id: 5, icon: Award, text: 'Silver Partner tier unlocked', time: '2 days ago', amount: null },
  ];

  wholesale(price: number): number {
    return Math.round(price * 0.7);
  }
}
