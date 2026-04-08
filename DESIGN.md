# Design Brief

## Direction

**Popular Star** — a dark teal social media tycoon game with game-UI panels, gold accent stats, and colored semantic indicators.

## Tone

Playful maximalism with game-UI authenticity — intentional color coding (green=likes, red=dislikes, purple=sponsors, gray=comments) and pill-shaped stat bars create arcade-game feel over generic flat design.

## Differentiation

Colored stat systems + bold Space Grotesk typography create visual urgency and game-like feedback; every metric has its own accent color instead of uniform buttons.

## Color Palette

| Token           | OKLCH            | Role                          |
| --------------- | ---------------- | ----------------------------- |
| background      | 0.10 0.01 250    | Deep dark teal, main surface  |
| card            | 0.18 0.05 250    | Panel background, slightly elevated |
| primary         | 0.65 0.15 250    | Teal buttons, primary actions |
| accent          | 0.75 0.18 60     | Gold/orange, stats & labels   |
| chart-1 (likes) | 0.65 0.18 142    | Green engagement indicator    |
| chart-2 (dislike) | 0.60 0.20 15   | Red negative feedback         |
| chart-3 (sponsors) | 0.60 0.18 295 | Purple revenue indicator      |
| chart-4 (comments) | 0.50 0.04 250 | Gray neutral metric           |
| destructive     | 0.60 0.20 15     | Red action warning            |

## Typography

- Display: **Space Grotesk** — bold, geometric, game-like headings and stat numbers
- Body: **DM Sans** — clean, crisp labels and game instructions
- Scale: stats `text-2xl font-bold font-display`, labels `text-xs uppercase tracking-widest text-accent`

## Elevation & Depth

Layered dark panels with teal-hinted borders; shadows subtle (no glow), borders define hierarchy via color saturation not elevation.

## Structural Zones

| Zone    | Background           | Border              | Notes                          |
| ------- | -------------------- | ------------------- | ------------------------------ |
| Header  | card (teal panel)    | border, accent top  | Platform selector, title       |
| Content | alternating bg/card  | —                   | Platform tiles, channel cards  |
| Modal   | popover + backdrop   | accent border-l/r   | Dashboard, settings overlay    |

## Spacing & Rhythm

16px gap between sections; 8px padding within cards; stat bars 8px height with 12px spacing — tight density reflects game UI convention.

## Component Patterns

- Buttons: pill-shaped `rounded-full`, teal primary or gold accent, scale-105 hover
- Cards: `rounded-lg`, teal border, stat bars with color-coded background, bold numeric values
- Badges: uppercase `text-accent` labels on chart elements
- Stat Bars: `stat-bar` + semantic class (`stat-bar-likes`, `stat-bar-sponsors`, etc.)

## Motion

- Entrance: cards fade-in 0.2s staggered
- Hover: buttons scale-105, cards opacity-90
- Active: buttons scale-95 press feedback
- Stat change: bars transition-smooth width adjustment 0.3s

## Constraints

- No light mode (dark teal only)
- No generic gradients; color coding must be semantic (green=good, red=bad, purple=money, gray=neutral)
- Stat bars always pill-shaped `rounded-full`
- Gold accent used sparingly (stats, labels, key highlights only)

## Signature Detail

Colored stat bar system paired with Space Grotesk bold numbers creates immediate game-UI recognition and makes every metric visually distinct without UI clutter.
