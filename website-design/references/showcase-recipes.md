# Showcase recipes: phone frames, browser frames and other ways to show the product honestly

A phone or browser frame with a **real screenshot** is one of the strongest proof elements on a product site, and also
one of the easiest to turn into slop. These recipes are pure CSS (no images for the frame), responsive, and respect
reduced motion. The CSS below was rendered and checked in Chrome. Rules first.

## Contents
1. Rules that keep it honest
2. Phone frame
3. Auto-scrolling screenshot inside the phone
4. Browser window frame
5. Tilted pair of phones
6. Where to use them
7. Other showcase patterns

## 1. Rules that keep it honest

- **Real screenshot of the real product** (or a clearly marked `[ZRZUT EKRANU PRODUKTU]` placeholder while it is missing).
  Never a fake dashboard, invented numbers or a generic app UI: that is the loudest slop in product design.
- **Crop and simplify for mobile:** the phone shows the mobile layout or a focused detail, not a squeezed desktop page.
- **Sharp:** screenshots at 2× the display size (retina), AVIF/WebP, `width`/`height` set, `loading="lazy"` below the fold.
- **The frame is quiet:** a neutral dark bezel, one soft shadow, no reflections or gradients on the glass, no brand logos of a
  phone maker. Do not copy a manufacturer's industrial design exactly; a generic rounded-rectangle device is enough.
- **Alt text** describes what the screen shows (the information), not "phone mockup".
- **Reduced motion:** an auto-scrolling screenshot stops and shows the top of the screenshot.
- **One showcase per page section**, with a point: it sits next to the sentence that explains what the viewer is looking at.

## 2. Phone frame

```html
<div class="phone"><div class="phone__screen">
  <img src="screen-wykres.avif" width="780" height="1690" alt="Wykres z poziomami pivotów na telefonie">
</div></div>
```
```css
.phone { --w: 280px; position: relative; width: min(var(--w), 100%); aspect-ratio: 9 / 19.5;
  padding: calc(var(--w) * .035); border-radius: calc(var(--w) * .16); background: #111;
  box-shadow: 0 0 0 2px #3a3a3c inset, 0 30px 60px -20px rgb(0 0 0 / .45), 0 12px 24px -12px rgb(0 0 0 / .35); }
.phone__screen { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: calc(var(--w) * .13); background: var(--color-surface-2); }
.phone__screen::before { /* the pill cut-out */ content: ""; position: absolute; z-index: 2; top: calc(var(--w) * .025); left: 50%;
  width: calc(var(--w) * .3); height: calc(var(--w) * .085); transform: translateX(-50%); border-radius: 99px; background: #000; }
.phone__screen > img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
```
For a placeholder add `.ph` content with `padding-top: 12%` so the label clears the cut-out. Size with `--w` (200–320 px on
desktop, `min(…, 100%)` on mobile).

## 3. Auto-scrolling screenshot inside the phone

Use a **tall** screenshot (a full-page capture of the mobile layout). The container query unit `cqh` makes the scroll
distance exact whatever the size.
```css
.phone__screen { container-type: size; }
.phone__scroll { display: block; width: 100%; height: auto; animation: shot 14s ease-in-out infinite alternate; }
@keyframes shot { to { transform: translateY(calc(-100% + 100cqh)); } }
.phone:hover .phone__scroll { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .phone__scroll { animation: none; } }
```
```html
<div class="phone"><div class="phone__screen"><img class="phone__scroll" src="screen-dlugi.avif" width="780" height="3400" alt="…"></div></div>
```
Pause when off-screen (IntersectionObserver toggling `animation-play-state`), keep the duration at 10–20 s so it reads
as a calm tour, and provide a way to stop it for people who cannot use hover (a "Zatrzymaj" button if it matters; the
reduced-motion rule covers the OS setting).

## 4. Browser window frame

```html
<div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">twojadomena.pl/wykres</span></div>
  <div class="browser__body"><img src="screen-desktop.avif" width="1600" height="1000" alt="…"></div></div>
```
```css
.browser { width: min(100%, 720px); border-radius: 12px; background: #fff; overflow: hidden;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .12), 0 24px 50px -20px rgb(0 0 0 / .4); }
.browser__bar { display: flex; align-items: center; gap: 6px; padding: 10px 12px; background: #f1efeb; border-bottom: 1px solid rgb(0 0 0 / .08); }
.browser__bar i { width: 10px; height: 10px; border-radius: 50%; background: #d0ccc4; }
.browser__url { flex: 1; margin-left: 10px; padding: 3px 10px; border-radius: 6px; background: #fff; font: 12px/1.4 system-ui; color: #555; }
.browser__body { aspect-ratio: 16 / 10; } .browser__body img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
```
In a dark design use a dark bar (`#1d1f22`) and a lighter URL pill.

## 5. Tilted pair of phones

```css
.pair { position: relative; width: min(360px, 100%); height: 420px; }
.pair .phone { --w: 200px; position: absolute; }
.pair .phone:nth-child(1) { left: 0; top: 30px; transform: rotate(-6deg); }
.pair .phone:nth-child(2) { left: 150px; top: 0; transform: rotate(5deg); }
@media (max-width: 480px) { .pair { height: 380px; } .pair .phone { --w: 170px; } .pair .phone:nth-child(2) { left: 120px; } }
```
Two screens that tell a before/after or a two-step story; never more than two. Rotation under 8°; remove it for
`prefers-reduced-motion` only if you animate it.

## 6. Where to use them

| Site | Good use | Style family fit |
|---|---|---|
| App, SaaS, bot | hero: promise + one phone or browser frame; feature sections: a focused crop each | tech, swiss, calm |
| Booking, service with an app | "jak wygląda rezerwacja" with a scrolling phone | calm, warm |
| Trading, charts, dashboards | a browser frame of the real chart; a phone for mobile alerts | tech, swiss |
| Shop with an app | the app screen next to the offer | bold, warm |
| Local service | rarely; a before/after is a better proof | industrial |

## 7. Other showcase patterns

- **Video of real use** (3–8 s loop, muted, poster, under 5 MB) in a frame; pause off-screen.
- **Annotated screenshot:** numbered markers with short captions (real UI, not a drawing).
- **Split before/after slider** (the demo template's signature example).
- **Sticky product stage:** the frame stays while three captions scroll past (`motion-system.md` §4.3).
- **Bento tiles:** each tile a cropped real screen with one caption (tech family).
- **Embedded live widget:** a real calculator or chart that visitors can use, not a picture of one.
