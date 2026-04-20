import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
    title: 'Ayuway — Ancient wisdom. Everyday rituals.',
  },
  {
    path: 'shop',
    loadComponent: () => import('./pages/shop/shop').then((m) => m.ShopComponent),
    title: 'Shop · Ayuway',
  },
  {
    path: 'product/:code',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((m) => m.ProductDetailComponent),
    title: 'Product · Ayuway',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent),
    title: 'About · Ayuway',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactComponent),
    title: 'Contact · Ayuway',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginComponent),
    title: 'Sign in · Ayuway',
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.CheckoutComponent),
    canActivate: [authGuard],
    title: 'Checkout · Ayuway',
  },
  {
    path: 'distributor',
    loadComponent: () =>
      import('./pages/distributor/distributor').then((m) => m.DistributorComponent),
    title: 'Partners · Ayuway',
  },
  { path: '**', redirectTo: '' },
];
