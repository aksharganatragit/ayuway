import { Injectable, signal, computed } from '@angular/core';
import { PRODUCTS } from '../data/products.data';
import { CATEGORIES } from '../data/categories.data';
import { CategorySlug, Product, Category } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly _products = signal<Product[]>(PRODUCTS);
  private readonly _categories = signal<Category[]>(CATEGORIES);

  readonly products = this._products.asReadonly();
  readonly categories = this._categories.asReadonly();

  readonly bestsellers = computed(() => this._products().filter((p) => p.bestseller));
  readonly featured = computed(() => this._products().filter((p) => p.featured));
  readonly newArrivals = computed(() => this._products().filter((p) => p.new));

  readonly concerns = computed(() => {
    const set = new Set<string>();
    this._products().forEach((p) => p.concerns.forEach((c) => set.add(c)));
    return Array.from(set).sort();
  });

  readonly forms = computed(() => {
    const set = new Set<string>();
    this._products().forEach((p) => set.add(p.form));
    return Array.from(set).sort();
  });

  getByCode(code: string): Product | undefined {
    return this._products().find((p) => p.code === code);
  }

  getByCategory(slug: CategorySlug): Product[] {
    return this._products().filter((p) => p.category === slug);
  }

  getCategory(slug: CategorySlug): Category | undefined {
    return this._categories().find((c) => c.slug === slug);
  }

  filter(options: {
    categories?: CategorySlug[];
    concerns?: string[];
    forms?: string[];
    search?: string;
    sort?: 'featured' | 'price-asc' | 'price-desc' | 'name';
  }): Product[] {
    let list = [...this._products()];

    if (options.categories?.length) {
      list = list.filter((p) => options.categories!.includes(p.category));
    }
    if (options.concerns?.length) {
      list = list.filter((p) => p.concerns.some((c) => options.concerns!.includes(c)));
    }
    if (options.forms?.length) {
      list = list.filter((p) => options.forms!.includes(p.form));
    }
    if (options.search) {
      const q = options.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    }

    switch (options.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        list.sort(
          (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
            (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0)
        );
        break;
    }

    return list;
  }

  related(product: Product, limit = 4): Product[] {
    return this._products()
      .filter((p) => p.code !== product.code && p.category === product.category)
      .slice(0, limit);
  }
}
