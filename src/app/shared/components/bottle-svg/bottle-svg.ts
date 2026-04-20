import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-bottle-svg',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.viewBox]="viewBox()"
      xmlns="http://www.w3.org/2000/svg"
      class="h-full w-full drop-shadow-xl"
      [class]="floatClass()"
    >
      <defs>
        <linearGradient [id]="gradId()" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" [attr.stop-color]="'#ffffff'" />
          <stop offset="50%" [attr.stop-color]="'#f8fafc'" />
          <stop offset="100%" [attr.stop-color]="'#e2e8f0'" />
        </linearGradient>
        <linearGradient [id]="bandId()" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" [attr.stop-color]="accentDark()" />
          <stop offset="100%" [attr.stop-color]="accent()" />
        </linearGradient>
        <filter [id]="shadowId()" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dx="0" dy="4" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.2" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      @switch (form()) {
        @case ('oil') {
          <ng-container *ngTemplateOutlet="oilBottle"></ng-container>
        }
        @case ('ghee') {
          <ng-container *ngTemplateOutlet="jarBottle"></ng-container>
        }
        @case ('cream') {
          <ng-container *ngTemplateOutlet="jarBottle"></ng-container>
        }
        @case ('paste') {
          <ng-container *ngTemplateOutlet="tubeBottle"></ng-container>
        }
        @case ('wash') {
          <ng-container *ngTemplateOutlet="tubeBottle"></ng-container>
        }
        @case ('powder') {
          <ng-container *ngTemplateOutlet="pouchBottle"></ng-container>
        }
        @case ('sticks') {
          <ng-container *ngTemplateOutlet="stickBottle"></ng-container>
        }
        @case ('liquid') {
          <ng-container *ngTemplateOutlet="oilBottle"></ng-container>
        }
        @default {
          <ng-container *ngTemplateOutlet="capsuleBottle"></ng-container>
        }
      }

      <!-- Capsule/tablet bottle (default) -->
      <ng-template #capsuleBottle>
        <g [attr.filter]="'url(#' + shadowId() + ')'">
          <rect x="70" y="40" width="60" height="30" rx="6" fill="#f1f5f9" />
          <rect x="66" y="62" width="68" height="14" rx="4" fill="#e2e8f0" />
          <path
            d="M 60 76 Q 60 70 68 70 L 132 70 Q 140 70 140 76 L 140 200 Q 140 220 120 220 L 80 220 Q 60 220 60 200 Z"
            [attr.fill]="'url(#' + gradId() + ')'"
            stroke="#cbd5e1"
            stroke-width="1"
          />
          <rect x="60" y="108" width="80" height="56" [attr.fill]="'url(#' + bandId() + ')'" />
          <text
            x="100"
            y="100"
            text-anchor="middle"
            class="font-display"
            font-size="13"
            font-weight="800"
            fill="#1F2421"
          >
            Ayuway
          </text>
          <text
            x="100"
            y="140"
            text-anchor="middle"
            font-family="'Barlow Condensed', Oswald, sans-serif"
            font-size="13"
            font-weight="700"
            fill="#FAF6EC"
            letter-spacing="1"
          >
            {{ shortName() }}
          </text>
          <text
            x="100"
            y="156"
            text-anchor="middle"
            font-size="7"
            fill="#FAF6EC"
            opacity="0.9"
            letter-spacing="0.5"
          >
            {{ quantity() }}
          </text>
          <text
            x="100"
            y="185"
            text-anchor="middle"
            font-size="6"
            fill="#64748b"
            opacity="0.7"
          >
            {{ tagline() }}
          </text>
        </g>
      </ng-template>

      <!-- Oil bottle (tall, slim) -->
      <ng-template #oilBottle>
        <g [attr.filter]="'url(#' + shadowId() + ')'">
          <rect x="88" y="35" width="24" height="22" rx="3" fill="#1F2421" />
          <path
            d="M 80 58 L 80 80 Q 70 82 70 95 L 70 215 Q 70 228 82 228 L 118 228 Q 130 228 130 215 L 130 95 Q 130 82 120 80 L 120 58 Z"
            [attr.fill]="'url(#' + gradId() + ')'"
            stroke="#cbd5e1"
            stroke-width="1"
          />
          <rect x="70" y="120" width="60" height="60" [attr.fill]="accent()" opacity="0.9" />
          <text
            x="100"
            y="110"
            text-anchor="middle"
            font-size="11"
            font-weight="800"
            fill="#1F2421"
            class="font-display"
          >
            Ayuway
          </text>
          <text
            x="100"
            y="145"
            text-anchor="middle"
            font-family="'Barlow Condensed', Oswald, sans-serif"
            font-size="11"
            font-weight="700"
            fill="#FAF6EC"
          >
            {{ shortName() }}
          </text>
          <text
            x="100"
            y="165"
            text-anchor="middle"
            font-size="7"
            fill="#FAF6EC"
            opacity="0.9"
          >
            {{ quantity() }}
          </text>
        </g>
      </ng-template>

      <!-- Jar (wide, short - ghee, cream) -->
      <ng-template #jarBottle>
        <g [attr.filter]="'url(#' + shadowId() + ')'">
          <rect x="55" y="55" width="90" height="22" rx="5" fill="#f1f5f9" stroke="#cbd5e1" />
          <rect
            x="50"
            y="77"
            width="100"
            height="155"
            rx="10"
            [attr.fill]="'url(#' + gradId() + ')'"
            stroke="#cbd5e1"
          />
          <rect x="50" y="115" width="100" height="70" [attr.fill]="accent()" opacity="0.92" />
          <text
            x="100"
            y="108"
            text-anchor="middle"
            font-size="13"
            font-weight="800"
            fill="#1F2421"
            class="font-display"
          >
            Ayuway
          </text>
          <text
            x="100"
            y="150"
            text-anchor="middle"
            font-family="'Barlow Condensed', Oswald, sans-serif"
            font-size="13"
            font-weight="700"
            fill="#FAF6EC"
            letter-spacing="1"
          >
            {{ shortName() }}
          </text>
          <text
            x="100"
            y="170"
            text-anchor="middle"
            font-size="8"
            fill="#FAF6EC"
            opacity="0.9"
          >
            {{ quantity() }}
          </text>
          <text
            x="100"
            y="205"
            text-anchor="middle"
            font-size="7"
            fill="#64748b"
            opacity="0.7"
          >
            {{ tagline() }}
          </text>
        </g>
      </ng-template>

      <!-- Tube (paste/wash) -->
      <ng-template #tubeBottle>
        <g [attr.filter]="'url(#' + shadowId() + ')'">
          <path
            d="M 70 50 L 130 50 L 130 60 L 140 220 Q 140 232 128 232 L 72 232 Q 60 232 60 220 L 70 60 Z"
            [attr.fill]="'url(#' + gradId() + ')'"
            stroke="#cbd5e1"
          />
          <rect x="85" y="38" width="30" height="14" rx="3" fill="#1F2421" />
          <rect x="63" y="120" width="74" height="70" [attr.fill]="accent()" opacity="0.9" />
          <text
            x="100"
            y="105"
            text-anchor="middle"
            font-size="11"
            font-weight="800"
            fill="#1F2421"
            class="font-display"
          >
            Ayuway
          </text>
          <text
            x="100"
            y="152"
            text-anchor="middle"
            font-family="'Barlow Condensed', Oswald, sans-serif"
            font-size="11"
            font-weight="700"
            fill="#FAF6EC"
          >
            {{ shortName() }}
          </text>
          <text x="100" y="172" text-anchor="middle" font-size="7" fill="#FAF6EC">
            {{ quantity() }}
          </text>
        </g>
      </ng-template>

      <!-- Pouch (powder) -->
      <ng-template #pouchBottle>
        <g [attr.filter]="'url(#' + shadowId() + ')'">
          <path
            d="M 55 50 L 145 50 L 150 70 L 150 225 Q 150 235 140 235 L 60 235 Q 50 235 50 225 L 50 70 Z"
            [attr.fill]="'url(#' + gradId() + ')'"
            stroke="#cbd5e1"
          />
          <rect x="50" y="115" width="100" height="80" [attr.fill]="accent()" opacity="0.9" />
          <text
            x="100"
            y="95"
            text-anchor="middle"
            font-size="14"
            font-weight="800"
            fill="#1F2421"
            class="font-display"
          >
            Ayuway
          </text>
          <text
            x="100"
            y="155"
            text-anchor="middle"
            font-family="'Barlow Condensed', Oswald, sans-serif"
            font-size="12"
            font-weight="700"
            fill="#FAF6EC"
          >
            {{ shortName() }}
          </text>
          <text x="100" y="175" text-anchor="middle" font-size="8" fill="#FAF6EC">
            {{ quantity() }}
          </text>
        </g>
      </ng-template>

      <!-- Incense sticks box -->
      <ng-template #stickBottle>
        <g [attr.filter]="'url(#' + shadowId() + ')'">
          <rect
            x="55"
            y="60"
            width="90"
            height="170"
            rx="4"
            [attr.fill]="'url(#' + gradId() + ')'"
            stroke="#cbd5e1"
          />
          <rect x="55" y="110" width="90" height="70" [attr.fill]="accent()" opacity="0.9" />
          <line x1="75" y1="40" x2="75" y2="60" stroke="#1F2421" stroke-width="1.5" />
          <line x1="90" y1="38" x2="90" y2="60" stroke="#1F2421" stroke-width="1.5" />
          <line x1="105" y1="40" x2="105" y2="60" stroke="#1F2421" stroke-width="1.5" />
          <line x1="120" y1="38" x2="120" y2="60" stroke="#1F2421" stroke-width="1.5" />
          <circle cx="75" cy="38" r="2" fill="#C97B5C" />
          <circle cx="90" cy="36" r="2" fill="#C97B5C" />
          <circle cx="105" cy="38" r="2" fill="#C97B5C" />
          <circle cx="120" cy="36" r="2" fill="#C97B5C" />
          <text
            x="100"
            y="100"
            text-anchor="middle"
            font-size="12"
            font-weight="800"
            fill="#1F2421"
            class="font-display"
          >
            Ayuway
          </text>
          <text
            x="100"
            y="150"
            text-anchor="middle"
            font-family="'Barlow Condensed', Oswald, sans-serif"
            font-size="11"
            font-weight="700"
            fill="#FAF6EC"
          >
            {{ shortName() }}
          </text>
          <text x="100" y="170" text-anchor="middle" font-size="8" fill="#FAF6EC">
            {{ quantity() }}
          </text>
        </g>
      </ng-template>
    </svg>
  `,
  imports: [NgTemplateOutlet],
})
export class BottleSvgComponent {
  product = input.required<Product>();
  animate = input<boolean>(true);

  form = computed(() => this.product().form);
  accent = computed(() => this.product().accentColor);
  accentDark = computed(() => this.darken(this.product().accentColor));
  quantity = computed(() => this.product().quantity);
  tagline = computed(() => this.product().tagline);

  viewBox = computed(() => '0 0 200 260');
  shortName = computed(() => {
    const n = this.product().name.replace('Gausudha ', '');
    return n.toUpperCase();
  });

  gradId = computed(() => `grad-${this.product().code}`);
  bandId = computed(() => `band-${this.product().code}`);
  shadowId = computed(() => `shadow-${this.product().code}`);

  floatClass = computed(() => (this.animate() ? 'animate-float' : ''));

  private darken(hex: string, amount = 0.15): string {
    const h = hex.replace('#', '');
    const r = Math.max(0, parseInt(h.slice(0, 2), 16) - Math.round(255 * amount));
    const g = Math.max(0, parseInt(h.slice(2, 4), 16) - Math.round(255 * amount));
    const b = Math.max(0, parseInt(h.slice(4, 6), 16) - Math.round(255 * amount));
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  }
}
