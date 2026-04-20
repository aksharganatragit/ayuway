import { Injectable, signal, computed } from '@angular/core';

export type UserRole = 'customer' | 'distributor';

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  distributorId?: string;
}

const STORAGE_KEY = 'ayuway.auth.v1';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<AuthUser | null>(this.load());

  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  readonly isDistributor = computed(() => this._user()?.role === 'distributor');

  login(email: string, _password: string, role: UserRole): AuthUser {
    const user: AuthUser = {
      name: this.nameFromEmail(email),
      email,
      role,
      distributorId: role === 'distributor' ? this.generateDistId(email) : undefined,
    };
    this._user.set(user);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {}
    return user;
  }

  logout(): void {
    this._user.set(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  private nameFromEmail(email: string): string {
    const part = email.split('@')[0] || 'Guest';
    return part
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  private generateDistId(email: string): string {
    const hash = email
      .split('')
      .reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 0);
    return `AYU-D-${Math.abs(hash).toString().padStart(6, '0').slice(0, 6)}`;
  }

  private load(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}
