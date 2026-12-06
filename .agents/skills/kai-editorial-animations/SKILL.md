---
name: kai-editorial-animations
description: >-
  Editorial pop-brutalist web design system and interactive animation patterns
  (Cream #f9f1e7, Ink #090909, Punch Red #e80000, 3D extruded typography,
  3D flip nav, lagging-trail cursor mask portrait reveal, curved SVG wave textPath
  ticker, scroll-lit character wave paragraph, scroll-drawn SVG road with moving car,
  light-sweep project cards, musical sine-wave skill discs with Web Audio API chimes,
  and brutalist card deck). Use when the user asks to apply these editorial styles
  or interactive animations to a new or existing website.
---

# Kai Editorial & Pop-Brutalist Animation System

Use this skill to apply a cohesive, high-craft editorial pop-brutalist visual system and interactive motion toolkit to any portfolio, agency, or product website.

---

## 1. Color & Typography Tokens

Default palette (swap `--cream`, `--ink`, and `--red` cleanly if the brand uses a different accent):

```css
:root {
  --cream: #f9f1e7;
  --ink: #090909;
  --red: #e80000;
  --muted: #716b64;
}
```

- **Display Font:** `BARABARA` (`@font-face` bundled from `./assets/BARABARA-final.otf` so Next.js `basePath` / GitHub Pages prefixes it automatically) or any ultra-bold condensed display typeface.
- **Body Font:** `M PLUS Rounded 1c` (loaded via CSS `@import url(...)` to avoid Turbopack Google Font internal subset errors).
- **Accent Nav Font:** `Yusei Magic` uppercase.

---

## 2. 3D Flip Navbar Links & 3D Shadow CTA

Dual-face vertical flip inside an overflow-clipped grid (`1fr / 1fr`):

```css
.kai-nav-flip {
  perspective: 550px;
  display: inline-flex;
  align-items: center;
  padding: 10px 3px;
}
.kai-nav-clip {
  display: grid;
  grid-template: 1fr / 1fr;
  height: 1.6em;
  line-height: 1.6em;
  overflow: hidden;
}
.kai-nav-face {
  grid-area: 1 / 1;
  white-space: nowrap;
  transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1);
}
.kai-nav-face-back {
  color: var(--red);
  text-shadow: 1px 1px 0 var(--ink), 2px 2px 0 var(--ink), 3px 3px 0 rgba(9, 9, 9, 0.32);
  transform: translateY(110%);
}
.kai-nav-flip:hover .kai-nav-face:first-child { transform: translateY(-110%) rotateX(8deg); }
.kai-nav-flip:hover .kai-nav-face-back { transform: translate(0, 0); }

.kai-hire-btn {
  color: var(--ink);
  text-shadow: 2px 2px 0 var(--red);
  transition: transform 0.2s, text-shadow 0.2s;
}
.kai-hire-btn:hover {
  text-shadow: 4px 4px 0 var(--red);
  transform: translate(-2px, -2px);
}
```

---

## 3. 3D Multi-Layer Extruded Headings

10-layer stepped red extrusion with subtle hover tilt:

```css
.heading-3d-shell {
  perspective: 1100px;
  perspective-origin: 50% 42%;
}
.heading-3d-red {
  font-family: 'BARABARA', 'Arial Black', sans-serif;
  color: #0b0b0b;
  text-transform: uppercase;
  transform: rotateX(10deg) translateZ(28px);
  transform-style: preserve-3d;
  text-shadow:
    0 1px #fcf5ee,
    1px 2px #ffc8c6,
    2px 3px #fb8586,
    3px 4px #f15257,
    4px 5px #e80000,
    5px 6px #b90000,
    6px 7px #8c0000,
    7px 9px #540000,
    10px 19px 18px rgba(120, 0, 0, 0.23),
    16px 32px 35px rgba(0, 0, 0, 0.18);
  transition: transform 0.24s cubic-bezier(0.2, 0.7, 0.2, 1), text-shadow 0.24s;
}
.heading-3d-shell:hover .heading-3d-red {
  transform: rotateX(3deg) translateZ(34px);
}
```

> **Right-edge safety rule:** Always add `padding-right: 18px` on large `white-space: nowrap` display names (`clamp(64px, 9.4vw, 150px)`) so the `17px` 3D right drop-shadow never clips against the viewport edge.

---

## 4. Cursor-Mask Lagging-Trail Portrait Reveal + Magnetic Parallax

1. Run a `requestAnimationFrame` loop that lerps two trailing mask positions (`t1` factor `0.25`, `t2` factor `0.10`) behind the pointer `(target.x, target.y, target.r)`.
2. Apply CSS variables `--x`, `--y`, `--r` to a radial-gradient `mask-image`:
   ```css
   mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, #000 38%, #000000d1 56%, #0000006b 72%, #0000001f 87%, transparent 100%);
   ```
3. **Critical cutout rule:** When both base and reveal images are transparent PNG cutouts of different widths (e.g., wide helmet over narrower face), wrap each reveal `<img>` in `<span className="kai-reveal-layer">` with `background-color: var(--cream)` (`#f9f1e7`) so the masked circle cleanly paints over the base image instead of bleeding both silhouettes together.
4. **Magnetic tilt:** Map normalized cursor offset `nx = (clientX - left) / width - 0.5` to `translate(nx * 18px, ny * 14px)` on the portrait and inverse `rotateY(nx * 8deg) rotateX(ny * -6deg)` on the headline.

---

## 5. Curved SVG Ribbon Ticker (`<textPath>`)

Draw a wide `strokeWidth="154"` red `<path>` (`#e80000`) plus a matching `<mask>` (`strokeWidth="220"`), place repeated text inside `<textPath>`, and decrement `startOffset` continuously in `requestAnimationFrame`, wrapping modulo one repeat segment length (`textRef.current.getComputedTextLength() / 4`).

---

## 6. Scroll-Lit Character Wave Paragraph

- Render the paragraph as `<span className="kai-wave-word">` flex items inside a centered wrapping container (`display: flex; flex-wrap: wrap; justify-content: center; column-gap: 0.32em; row-gap: 0.14em;`). Never omit `flex-wrap: wrap`, or long headlines overflow into a single horizontal line.
- Compute scroll progress `p = clamp(0, 1, (vh - rect.top) / (vh + rect.height * 0.35))` and `lit = floor(p * 1.25 * totalChars)`.
- Characters with `idx < lit` switch from muted red (`rgba(232,0,0,0.32)`) to `#090909`; characters near the active wave front (`Math.abs(idx - lit) < 6`) lift `translateY(-4px)`.
- Anchor floating pills in the top/bottom padding bands (`padding: clamp(104px, 13vh, 148px) ...`) so they never cover the paragraph text.

---

## 7. Scroll-Drawn Winding SVG Road + Steered Vehicle

- Render 3 stacked `<path>` elements over an S-curve `ROAD_D`:
  1. Static road base (`stroke="#d8d0c5" strokeWidth="28"`)
  2. Active red fill (`stroke="#e80000" strokeWidth="24" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progress}`)
  3. Center dashed line (`stroke="#090909" strokeWidth="2" strokeDasharray="10 12"`)
- Sample `pathRef.current.getPointAtLength(totalLen * progress)` and two neighbor points (`±4px`) to compute tangent angle `Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI`, translating & rotating the top-down SVG car along the road.

---

## 8. Light-Sweep Project Cards & Infinite Hover-Paused Marquee

- **Light sweep:**
  ```css
  .light-sweep {
    background: linear-gradient(120deg, transparent 24%, rgba(255, 255, 255, 0.2) 47%, transparent 67%);
    transform: translateX(-155%);
    transition: transform 0.9s cubic-bezier(0.19, 1, 0.22, 1);
  }
  .group:hover .light-sweep { transform: translateX(140%); }
  ```
- Pair with `group-hover:scale-[1.06]` cover zoom and a bottom-left floating pill (`opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0`).
- **Marquee:** Duplicate the featured array (`[...items, ...items]`), animate `translateX(0) -> translateX(-50%)`, and toggle `animationPlayState: paused` on mouse enter.

---

## 9. Musical Sine-Wave Skill Discs + Web Audio API Chimes

- Position `N` circular discs across `left: ((i + 0.5) * 100) / N%` and `top: (9 - pitch) * 18px` with vertical labels (`writing-mode: vertical-rl`) in `BARABARA`.
- On hover (when Sound toggle is ON) or click, trigger a 160ms triangle-wave note using `window.AudioContext` (`osc.type = 'triangle'`, exponential gain ramp from `0.08` to `0.001`) so the skill wave doubles as a playable instrument with zero external audio files.

---

## 10. Brutalist Offset-Shadow Review Card Deck

- Place a `#f9f1e7` card with `border-2 border-[#090909] shadow-[10px_10px_0px_#090909]` centered inside a `#e80000` rounded stage.
- Cycle cards on click/tap or prev/next buttons using Framer Motion `AnimatePresence mode="wait"` (`initial={{ opacity: 0, rotate: -2, scale: 0.96, y: 18 }}` -> `exit={{ opacity: 0, rotate: 2, scale: 0.96, y: -18 }}`).

---

## Verification Checklist

1. Confirm zero horizontal overflow and no clipped headlines at `1280px`, `1440px`, and `375px` widths.
2. Add `suppressHydrationWarning` on `<html>` and `<body>` in Next.js `layout.tsx` to avoid browser-extension attribute warnings.
3. Prefix all public assets with `withBase(...)` if deploying to a GitHub Pages subpath (`/repo-name`).
4. Run `npm run build` and verify zero TypeScript or CSS errors.
