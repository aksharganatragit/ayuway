import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Search,
  SlidersHorizontal,
  X,
  Award,
  ShieldCheck,
  BadgeCheck,
  ChevronRight,
  Sparkles,
  Flame,
  Leaf,
  Droplet,
} from 'lucide-angular';
import { ProductService } from '../../core/services/product.service';
import { CategorySlug } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-shop',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, ProductCardComponent, RevealDirective],
  template: `
    <div class="bg-cream-100 min-h-screen">
      <!-- Page header -->
      <div class="gradient-sage border-b border-sage-100">
        <div class="max-container px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <nav class="text-xs text-sage-700 mb-4 flex items-center gap-2">
            <a routerLink="/" class="hover:text-sage-900">Home</a>
            <lucide-icon [img]="ChevronIcon" [size]="12"></lucide-icon>
            <span class="text-sage-900 font-medium">Shop</span>
          </nav>
          <h1 class="font-display text-4xl md:text-5xl font-bold text-sage-900">
            {{ pageTitle() }}
          </h1>
          <p class="mt-3 text-charcoal-light max-w-2xl">
            {{ pageSubtitle() }}
          </p>
        </div>
      </div>

      <div class="max-container px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid lg:grid-cols-[280px_1fr] gap-8">
          <!-- ========== LEFT SIDEBAR ========== -->
          <aside
            class="lg:sticky lg:top-28 lg:self-start"
            [class.hidden]="!filtersOpen()"
            [class.lg:block]="true"
          >
            <div class="space-y-4 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2">
              <!-- Search -->
              <div class="rounded-2xl bg-white shadow-soft p-4">
                <div class="relative">
                  <lucide-icon
                    [img]="SearchIcon"
                    [size]="18"
                    class="absolute left-3 top-1/2 -translate-y-1/2 text-sage-600"
                  ></lucide-icon>
                  <input
                    type="text"
                    [value]="search()"
                    (input)="search.set($any($event.target).value)"
                    placeholder="Search products, herbs..."
                    class="w-full rounded-xl bg-sage-50 pl-10 pr-3 py-2.5 text-sm text-sage-900 placeholder:text-charcoal-soft focus:outline-none focus:ring-2 focus:ring-sage-500"
                  />
                </div>
              </div>

              <!-- Quick links -->
              <div class="rounded-2xl bg-white shadow-soft p-4 space-y-1">
                <button
                  type="button"
                  (click)="togglePreset('bestsellers')"
                  [class.bg-turmeric-100]="preset() === 'bestsellers'"
                  [class.text-turmeric-900]="preset() === 'bestsellers'"
                  class="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-sage-800 hover:bg-sage-50 transition-colors"
                >
                  <lucide-icon [img]="SparklesIcon" [size]="16" class="text-turmeric-600"></lucide-icon>
                  Bestsellers
                </button>
                <button
                  type="button"
                  (click)="togglePreset('new')"
                  [class.bg-turmeric-100]="preset() === 'new'"
                  [class.text-turmeric-900]="preset() === 'new'"
                  class="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-sage-800 hover:bg-sage-50 transition-colors"
                >
                  <lucide-icon [img]="FlameIcon" [size]="16" class="text-terracotta"></lucide-icon>
                  New Arrivals
                </button>
                <button
                  type="button"
                  (click)="togglePreset('offers')"
                  [class.bg-turmeric-100]="preset() === 'offers'"
                  [class.text-turmeric-900]="preset() === 'offers'"
                  class="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-sage-800 hover:bg-sage-50 transition-colors"
                >
                  <lucide-icon [img]="Award" [size]="16" class="text-sage-600"></lucide-icon>
                  Offers
                </button>
              </div>

              <!-- Category accordion -->
              <div class="rounded-2xl bg-white shadow-soft p-4">
                <h4 class="font-display text-xs uppercase tracking-widest text-sage-700 font-semibold mb-3">
                  Shop by Category
                </h4>
                <div class="space-y-1">
                  @for (c of categories(); track c.slug) {
                    <button
                      type="button"
                      (click)="toggleCategory(c.slug)"
                      [class.bg-sage-100]="selectedCategories().includes(c.slug)"
                      [class.text-sage-900]="selectedCategories().includes(c.slug)"
                      class="w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm text-sage-800 hover:bg-sage-50 transition-colors"
                    >
                      <span class="flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full" [style.background-color]="c.accentColor"></span>
                        {{ c.label }}
                      </span>
                      <span class="text-xs text-sage-600">{{ categoryCount(c.slug) }}</span>
                    </button>
                  }
                  <div class="pt-2 mt-2 border-t border-sage-100">
                    <div class="text-[11px] text-charcoal-soft italic px-3">
                      + more categories coming soon
                    </div>
                  </div>
                </div>
              </div>

              <!-- Concern -->
              <div class="rounded-2xl bg-white shadow-soft p-4">
                <h4 class="font-display text-xs uppercase tracking-widest text-sage-700 font-semibold mb-3">
                  Shop by Concern
                </h4>
                <div class="flex flex-wrap gap-2">
                  @for (c of concerns(); track c) {
                    <button
                      type="button"
                      (click)="toggleConcern(c)"
                      [class.bg-sage-700]="selectedConcerns().includes(c)"
                      [class.text-cream]="selectedConcerns().includes(c)"
                      [class.border-sage-700]="selectedConcerns().includes(c)"
                      class="rounded-full border border-sage-200 px-3 py-1 text-xs font-medium text-sage-700 hover:border-sage-500 hover:bg-sage-50 transition-all capitalize"
                    >
                      {{ c.replace('-', ' ') }}
                    </button>
                  }
                </div>
              </div>

              <!-- Form -->
              <div class="rounded-2xl bg-white shadow-soft p-4">
                <h4 class="font-display text-xs uppercase tracking-widest text-sage-700 font-semibold mb-3">
                  Form
                </h4>
                <div class="flex flex-wrap gap-2">
                  @for (f of forms(); track f) {
                    <button
                      type="button"
                      (click)="toggleForm(f)"
                      [class.bg-turmeric-500]="selectedForms().includes(f)"
                      [class.text-sage-900]="selectedForms().includes(f)"
                      [class.border-turmeric-500]="selectedForms().includes(f)"
                      class="rounded-full border border-sage-200 px-3 py-1 text-xs font-medium text-sage-700 hover:border-turmeric-500 hover:bg-turmeric-50 transition-all capitalize"
                    >
                      {{ f }}
                    </button>
                  }
                </div>
              </div>

              <!-- Reset -->
              @if (hasFilters()) {
                <button
                  type="button"
                  (click)="clearFilters()"
                  class="w-full flex items-center justify-center gap-2 rounded-xl bg-terracotta/10 px-4 py-2 text-sm font-medium text-terracotta-dark hover:bg-terracotta/20 transition-colors"
                >
                  <lucide-icon [img]="XIcon" [size]="14"></lucide-icon>
                  Clear all filters
                </button>
              }

              <!-- Cert badges -->
              <div class="rounded-2xl bg-gradient-to-br from-sage-800 to-sage-900 text-cream p-5">
                <h4 class="font-display text-xs uppercase tracking-widest text-turmeric-300 mb-3">
                  Certified Pure
                </h4>
                <div class="grid grid-cols-2 gap-3">
                  <div class="flex items-center gap-2">
                    <lucide-icon [img]="Award" [size]="18" class="text-turmeric-300"></lucide-icon>
                    <span class="text-xs">FDSA</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <lucide-icon [img]="ShieldCheck" [size]="18" class="text-turmeric-300"></lucide-icon>
                    <span class="text-xs">FSSAI</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <lucide-icon [img]="BadgeCheck" [size]="18" class="text-turmeric-300"></lucide-icon>
                    <span class="text-xs">AYUSH</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <lucide-icon [img]="LeafIcon" [size]="18" class="text-turmeric-300"></lucide-icon>
                    <span class="text-xs">Cruelty-Free</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <!-- ========== PRODUCT GRID ========== -->
          <div>
            <!-- Sort + Filter toggle -->
            <div class="flex items-center justify-between gap-3 mb-6">
              <div class="text-sm text-charcoal-soft">
                Showing <span class="font-semibold text-sage-900">{{ filteredProducts().length }}</span>
                of {{ allCount() }} products
              </div>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="filtersOpen.set(!filtersOpen())"
                  class="lg:hidden inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-sage-800 shadow-soft"
                >
                  <lucide-icon [img]="SlidersIcon" [size]="16"></lucide-icon>
                  Filters
                </button>
                <select
                  [value]="sort()"
                  (change)="sort.set($any($event.target).value)"
                  class="rounded-full bg-white px-4 py-2 text-sm font-medium text-sage-800 shadow-soft focus:outline-none focus:ring-2 focus:ring-sage-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>
            </div>

            <!-- Active filter chips -->
            @if (hasFilters()) {
              <div class="flex flex-wrap gap-2 mb-6">
                @for (s of selectedCategories(); track s) {
                  <button (click)="toggleCategory(s)" class="inline-flex items-center gap-1 rounded-full bg-sage-100 px-3 py-1 text-xs text-sage-800 hover:bg-sage-200">
                    {{ categoryLabel(s) }}
                    <lucide-icon [img]="XIcon" [size]="12"></lucide-icon>
                  </button>
                }
                @for (c of selectedConcerns(); track c) {
                  <button (click)="toggleConcern(c)" class="inline-flex items-center gap-1 rounded-full bg-sage-100 px-3 py-1 text-xs text-sage-800 hover:bg-sage-200 capitalize">
                    {{ c.replace('-', ' ') }}
                    <lucide-icon [img]="XIcon" [size]="12"></lucide-icon>
                  </button>
                }
                @for (f of selectedForms(); track f) {
                  <button (click)="toggleForm(f)" class="inline-flex items-center gap-1 rounded-full bg-sage-100 px-3 py-1 text-xs text-sage-800 hover:bg-sage-200 capitalize">
                    {{ f }}
                    <lucide-icon [img]="XIcon" [size]="12"></lucide-icon>
                  </button>
                }
              </div>
            }

            @if (filteredProducts().length === 0) {
              <div class="rounded-3xl bg-white shadow-card p-16 text-center">
                <div class="h-20 w-20 rounded-full bg-sage-100 grid place-items-center mx-auto mb-4">
                  <lucide-icon [img]="SearchIcon" [size]="36" class="text-sage-600"></lucide-icon>
                </div>
                <h3 class="font-display text-xl font-bold text-sage-900">No products match your filters</h3>
                <p class="mt-2 text-sm text-charcoal-soft">Try removing a filter or clearing them all.</p>
                <button (click)="clearFilters()" class="btn-primary mt-6">Clear filters</button>
              </div>
            } @else {
              <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                @for (product of filteredProducts(); track product.code; let i = $index) {
                  <div [appReveal]="(i % 6) * 60">
                    <app-product-card [product]="product" />
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ShopComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);

  readonly categories = this.productService.categories;
  readonly concerns = this.productService.concerns;
  readonly forms = this.productService.forms;

  readonly search = signal<string>('');
  readonly selectedCategories = signal<CategorySlug[]>([]);
  readonly selectedConcerns = signal<string[]>([]);
  readonly selectedForms = signal<string[]>([]);
  readonly sort = signal<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  readonly preset = signal<'bestsellers' | 'new' | 'offers' | null>(null);
  readonly filtersOpen = signal<boolean>(false);

  readonly allCount = computed(() => this.productService.products().length);

  readonly filteredProducts = computed(() => {
    const base = this.productService.filter({
      categories: this.selectedCategories(),
      concerns: this.selectedConcerns(),
      forms: this.selectedForms(),
      search: this.search() || undefined,
      sort: this.sort(),
    });
    switch (this.preset()) {
      case 'bestsellers':
        return base.filter((p) => p.bestseller);
      case 'new':
        return base.filter((p) => p.new);
      case 'offers':
        return base.filter((p) => p.mrp > p.price);
      default:
        return base;
    }
  });

  readonly hasFilters = computed(
    () =>
      this.selectedCategories().length > 0 ||
      this.selectedConcerns().length > 0 ||
      this.selectedForms().length > 0 ||
      this.search().length > 0 ||
      this.preset() !== null
  );

  readonly pageTitle = computed(() => {
    if (this.selectedCategories().length === 1) {
      return this.categoryLabel(this.selectedCategories()[0]);
    }
    if (this.preset() === 'bestsellers') return 'Bestsellers';
    if (this.preset() === 'new') return 'New Arrivals';
    if (this.preset() === 'offers') return 'Offers & Savings';
    return 'Shop all';
  });

  readonly pageSubtitle = computed(() => {
    if (this.selectedCategories().length === 1) {
      const cat = this.productService.getCategory(this.selectedCategories()[0]);
      return cat?.description ?? '';
    }
    return 'Explore the full Ayuway range — formulated with rare herbs, Panchagavya, and modern science.';
  });

  readonly SearchIcon = Search;
  readonly SlidersIcon = SlidersHorizontal;
  readonly XIcon = X;
  readonly ChevronIcon = ChevronRight;
  readonly SparklesIcon = Sparkles;
  readonly FlameIcon = Flame;
  readonly LeafIcon = Leaf;
  readonly DropletIcon = Droplet;
  readonly Award = Award;
  readonly ShieldCheck = ShieldCheck;
  readonly BadgeCheck = BadgeCheck;

  ngOnInit(): void {
    this.route.queryParams.subscribe((p) => {
      if (p['cat']) {
        this.selectedCategories.set([p['cat'] as CategorySlug]);
      }
      if (p['q']) {
        this.search.set(p['q']);
      }
      if (p['preset']) {
        this.preset.set(p['preset']);
      }
    });
  }

  categoryCount(slug: CategorySlug): number {
    return this.productService.getByCategory(slug).length;
  }

  categoryLabel(slug: CategorySlug): string {
    return this.productService.getCategory(slug)?.label ?? slug;
  }

  toggleCategory(slug: CategorySlug): void {
    this.selectedCategories.update((list) =>
      list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]
    );
  }

  toggleConcern(c: string): void {
    this.selectedConcerns.update((list) =>
      list.includes(c) ? list.filter((s) => s !== c) : [...list, c]
    );
  }

  toggleForm(f: string): void {
    this.selectedForms.update((list) =>
      list.includes(f) ? list.filter((s) => s !== f) : [...list, f]
    );
  }

  togglePreset(p: 'bestsellers' | 'new' | 'offers'): void {
    this.preset.update((cur) => (cur === p ? null : p));
  }

  clearFilters(): void {
    this.selectedCategories.set([]);
    this.selectedConcerns.set([]);
    this.selectedForms.set([]);
    this.search.set('');
    this.preset.set(null);
  }
}
