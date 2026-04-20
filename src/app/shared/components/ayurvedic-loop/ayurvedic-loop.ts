import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * Hero stage:
 *  - Centered Ayuway Gausudha bottle (large, floating gently)
 *  - Three breathing auras (gold / sage / water) pulsing behind
 *  - 5 ingredients spread across 2 concentric orbits, zero collisions:
 *      Outer (radius ~46%, 34s CW): 3 ingredients spaced 120° apart
 *                                    (Tulsi · Ashwagandha · Turmeric)
 *      Inner (radius ~36%, 26s CCW): 2 ingredients spaced 180° apart
 *                                    (Saffron · Neem)
 *    Within each orbit the ingredients rotate together as a rigid group →
 *    no collision possible. Across orbits the radial gap is ~10% of stage
 *    (~52px on 520px stage) vs 40px chips → clear clearance even when
 *    chips briefly align at the same angle.
 *  - Hovering the stage pauses the orbits; hover a chip for its label.
 *  - Respects prefers-reduced-motion.
 */
@Component({
  selector: 'app-ayurvedic-loop',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hero-stage">
      <!-- Breathing auras -->
      <div class="aura aura-1"></div>
      <div class="aura aura-2"></div>
      <div class="aura aura-3"></div>

      <!-- Decorative dashed rings (slow counter-rotate) -->
      <div class="absolute inset-0 animate-spin-slow pointer-events-none">
        <svg viewBox="0 0 400 400" class="w-full h-full" fill="none">
          <circle cx="200" cy="200" r="184" stroke="#E8C468" stroke-width="1" stroke-dasharray="3 7" opacity="0.3" />
        </svg>
      </div>
      <div class="absolute inset-10 animate-spin-reverse pointer-events-none">
        <svg viewBox="0 0 400 400" class="w-full h-full" fill="none">
          <circle cx="200" cy="200" r="172" stroke="#B8D4E3" stroke-width="1" stroke-dasharray="2 6" opacity="0.4" />
        </svg>
      </div>

      <!-- ============ OUTER ORBIT · radius ~45% · 20s CW ============ -->
      <div class="orbit" style="--orb-dur: 20s; --orb-start: 0s;">
        <!-- Tulsi at 30° -->
        <div class="orbit-slot" style="--slot-angle: 30deg;">
          <div class="ingredient" style="--orb-top: 0%;">
            <div class="ingredient-chip" style="border: 2px solid #B8D2A9;">
              <svg viewBox="0 0 40 40" class="h-8 w-8 sm:h-10 sm:w-10">
                <path d="M20 6 Q10 14 12 28 Q20 32 28 28 Q30 14 20 6Z" fill="#5E8A4E" />
                <path d="M20 8 L20 30" stroke="#3E5C3A" stroke-width="1" fill="none" />
                <path d="M20 14 L14 18 M20 18 L13 22 M20 22 L14 26 M20 14 L26 18 M20 18 L27 22 M20 22 L26 26" stroke="#3E5C3A" stroke-width="0.6" fill="none" />
              </svg>
            </div>
            <div class="ingredient-label">Tulsi · Holy Basil</div>
          </div>
        </div>
        <!-- Ashwagandha at 150° -->
        <div class="orbit-slot" style="--slot-angle: 150deg;">
          <div class="ingredient" style="--orb-top: 0%;">
            <div class="ingredient-chip" style="border: 2px solid #D9C2A6;">
              <svg viewBox="0 0 40 40" class="h-8 w-8 sm:h-10 sm:w-10">
                <path d="M20 6 Q14 12 16 22 Q13 28 16 34 Q20 30 19 24 Q24 22 22 14 Q23 10 20 6Z" fill="#9A7B5E" />
                <path d="M16 22 Q10 24 8 28" stroke="#9A7B5E" stroke-width="1.5" fill="none" stroke-linecap="round" />
                <path d="M22 20 Q28 22 30 28" stroke="#9A7B5E" stroke-width="1.5" fill="none" stroke-linecap="round" />
                <circle cx="20" cy="14" r="1.5" fill="#6F5842" />
              </svg>
            </div>
            <div class="ingredient-label">Ashwagandha · Root of Vitality</div>
          </div>
        </div>
        <!-- Turmeric at 270° -->
        <div class="orbit-slot" style="--slot-angle: 270deg;">
          <div class="ingredient" style="--orb-top: 0%;">
            <div class="ingredient-chip" style="border: 2px solid #F8E0A4;">
              <svg viewBox="0 0 40 40" class="h-8 w-8 sm:h-10 sm:w-10">
                <path d="M8 22 Q12 14 20 14 Q30 14 32 22 Q30 30 20 30 Q10 30 8 22Z" fill="#E8A63A" />
                <path d="M14 18 Q20 16 26 18" stroke="#B87320" stroke-width="1" fill="none" />
                <path d="M14 26 Q20 24 26 26" stroke="#B87320" stroke-width="1" fill="none" />
                <circle cx="14" cy="22" r="1" fill="#8C5418" />
                <circle cx="22" cy="22" r="1" fill="#8C5418" />
                <circle cx="28" cy="22" r="1" fill="#8C5418" />
              </svg>
            </div>
            <div class="ingredient-label">Turmeric · Golden Healer</div>
          </div>
        </div>
      </div>

      <!-- ============ INNER ORBIT · radius ~33% · 16s CCW ============ -->
      <div class="orbit" style="--orb-dur: 16s; --orb-dir: reverse; --orb-start: -8s;">
        <!-- Saffron at 90° -->
        <div class="orbit-slot" style="--slot-angle: 90deg;">
          <div class="ingredient" style="--orb-top: 12%;">
            <div class="ingredient-chip" style="border: 2px solid #F0B4A8;">
              <svg viewBox="0 0 40 40" class="h-8 w-8 sm:h-10 sm:w-10">
                <path d="M14 10 Q16 20 15 30" stroke="#D65340" stroke-width="2.2" fill="none" stroke-linecap="round" />
                <path d="M20 8 Q22 20 20 32" stroke="#B24130" stroke-width="2.2" fill="none" stroke-linecap="round" />
                <path d="M26 10 Q24 20 25 30" stroke="#D65340" stroke-width="2.2" fill="none" stroke-linecap="round" />
                <circle cx="14" cy="30" r="1.2" fill="#8B3225" />
                <circle cx="20" cy="32" r="1.2" fill="#8B3225" />
                <circle cx="25" cy="30" r="1.2" fill="#8B3225" />
              </svg>
            </div>
            <div class="ingredient-label">Saffron · Royal Spice</div>
          </div>
        </div>
        <!-- Neem at 270° -->
        <div class="orbit-slot" style="--slot-angle: 270deg;">
          <div class="ingredient" style="--orb-top: 12%;">
            <div class="ingredient-chip" style="border: 2px solid #B8D4E3;">
              <svg viewBox="0 0 40 40" class="h-8 w-8 sm:h-10 sm:w-10">
                <g transform="translate(20 20)">
                  <path d="M0 0 Q-8 -2 -14 -10 Q-8 -14 -2 -6 Z" fill="#6FA8C3" />
                  <path d="M0 0 Q8 -2 14 -10 Q8 -14 2 -6 Z" fill="#6FA8C3" />
                  <path d="M0 0 Q-8 2 -14 10 Q-8 14 -2 6 Z" fill="#4B92B3" />
                  <path d="M0 0 Q8 2 14 10 Q8 14 2 6 Z" fill="#4B92B3" />
                  <circle cx="0" cy="0" r="2.5" fill="#2C5F7A" />
                </g>
              </svg>
            </div>
            <div class="ingredient-label">Neem · Nature's Shield</div>
          </div>
        </div>
      </div>

      <!-- ============ CENTRAL BOTTLE — Ayuway Gausudha ============ -->
      <div class="bottle-wrap">
        <svg
          viewBox="0 0 200 280"
          xmlns="http://www.w3.org/2000/svg"
          class="h-full w-full drop-shadow-2xl"
          aria-label="Ayuway Gausudha bottle"
        >
          <defs>
            <linearGradient id="heroBottleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="45%" stop-color="#f6f8fb" />
              <stop offset="100%" stop-color="#dde4eb" />
            </linearGradient>
            <linearGradient id="heroBandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3E5C3A" />
              <stop offset="100%" stop-color="#7BA568" />
            </linearGradient>
            <filter id="heroShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
              <feOffset dx="0" dy="6" result="off" />
              <feComponentTransfer><feFuncA type="linear" slope="0.25" /></feComponentTransfer>
              <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <g filter="url(#heroShadow)">
            <!-- cap -->
            <rect x="65" y="14" width="70" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.6" />
            <rect x="62" y="42" width="76" height="12" rx="3" fill="#e2e8f0" />

            <!-- body -->
            <path
              d="M 52 54 Q 52 50 60 50 L 140 50 Q 148 50 148 54 L 148 240 Q 148 264 126 264 L 74 264 Q 52 264 52 240 Z"
              fill="url(#heroBottleGrad)"
              stroke="#cbd5e1"
              stroke-width="1"
            />

            <!-- brand · Ayuway® -->
            <text
              x="100"
              y="86"
              text-anchor="middle"
              font-size="20"
              font-weight="800"
              fill="#1F2421"
              font-family="Poppins, sans-serif"
            >Ayuway<tspan font-size="10" dy="-6">®</tspan></text>

            <!-- tagline -->
            <text
              x="100"
              y="104"
              text-anchor="middle"
              font-size="5"
              fill="#5A615C"
              letter-spacing="1.4"
              font-family="Poppins, sans-serif"
            >ADVANCE · SUPERIOR · POTENCY</text>

            <!-- green label band -->
            <rect x="52" y="114" width="96" height="84" fill="url(#heroBandGrad)" />

            <!-- GAUSUDHA (product line name) -->
            <text
              x="100"
              y="152"
              text-anchor="middle"
              font-size="20"
              font-weight="700"
              fill="#FAF6EC"
              letter-spacing="1.5"
              font-family="'Barlow Condensed', Oswald, sans-serif"
            >GAUSUDHA</text>

            <!-- 90 Capsules -->
            <text
              x="100"
              y="174"
              text-anchor="middle"
              font-size="10"
              font-weight="500"
              fill="#FAF6EC"
              opacity="0.95"
              font-family="Poppins, sans-serif"
            >90 Capsules</text>

            <!-- mini tagline inside band -->
            <text
              x="100"
              y="190"
              text-anchor="middle"
              font-size="4.5"
              fill="#FAF6EC"
              opacity="0.85"
              letter-spacing="0.8"
              font-family="Poppins, sans-serif"
            >Advance | Superior | Potency</text>

            <!-- small leaf emblem (replaces the crab — generic wellness mark) -->
            <g transform="translate(100 218)" opacity="0.7">
              <path d="M0 -8 Q-7 -3 -5 6 Q0 9 5 6 Q7 -3 0 -8Z" fill="#5E8A4E" />
              <path d="M0 -7 L0 7" stroke="#3E5C3A" stroke-width="0.6" fill="none" />
              <path d="M0 -3 L-4 0 M0 0 L-4 3 M0 -3 L4 0 M0 0 L4 3" stroke="#3E5C3A" stroke-width="0.4" fill="none" />
            </g>

            <!-- product descriptor -->
            <text
              x="100"
              y="240"
              text-anchor="middle"
              font-size="5.5"
              fill="#3E5C3A"
              font-weight="600"
              font-family="Poppins, sans-serif"
            >Pure Ayurvedic wellness</text>
            <text
              x="100"
              y="250"
              text-anchor="middle"
              font-size="5"
              fill="#5A615C"
              font-family="Poppins, sans-serif"
            >A2 Gir cow Panchagavya</text>
          </g>
        </svg>
      </div>
    </div>
  `,
})
export class AyurvedicLoopComponent {}
