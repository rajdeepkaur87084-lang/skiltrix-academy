# Design Brief

## Direction

Skiltrix Academy — A confident, bold tech-education platform with deep dark aesthetic, elevated card surfaces, and purposeful blue accent for CTAs and form elements.

## Tone

Modern and forward-thinking with restrained visual flourishes. Deep dark base signals tech sophistication; blue accent (OKLCH 0.65 0.25 260) conveys growth and learning without overwhelming simplicity.

## Differentiation

Intentional surface hierarchy across all zones: header with subtle border separation, content areas with card elevation and depth, footer grounding — no flat default backgrounds.

## Color Palette

| Token             | OKLCH              | Role                     |
| --------------- | -------------------- | ----------------------- |
| background      | 0.145 0.02 260       | Deep dark charcoal, primary surface |
| foreground      | 0.95 0.01 260        | High-contrast white text |
| card            | 0.18 0.024 260       | Elevated course/enquiry cards |
| primary         | 0.65 0.25 260        | Bold blue CTA buttons, accents |
| accent          | 0.75 0.18 200        | Secondary highlight (form focus) |
| muted           | 0.22 0.025 260       | Subtle backgrounds, disabled states |
| destructive     | 0.55 0.22 25         | Error/delete actions |
| success         | 0.6 0.18 150         | Validation, confirmations |

## Typography

- Display: Space Grotesk — bold headings, hero text, technical authority
- Body: DM Sans — paragraphs, UI labels, course descriptions, form text
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Card-based elevation hierarchy: muted backgrounds (0.22 lightness) for secondary surfaces, card layer (0.18) for course listings with shadow-md, popover layer (0.22) for enquiry form overlay. Subtle shadows create depth without glow effects.

## Structural Zones

| Zone    | Background      | Border               | Notes                    |
| ------- | --------------- | -------------------- | ----------------------- |
| Header  | card (0.18)     | border-bottom, subtle | Logo + nav, sticky top |
| Hero    | background      | —                    | Skiltrix branding, gradient accent text |
| Content | background      | —                    | Course cards with card background, 24px gaps |
| Enquiry | popover (0.22)  | subtle ring          | Overlay form with primary accent CTA |
| Footer  | muted (0.22)    | border-top, subtle   | Links, copyright, grounding |

## Spacing & Rhythm

Spacious density (1.5rem sections): 24px card gaps, 32px section margins, 16px content padding. Micro-spacing: 8px between form fields, 12px button padding.

## Component Patterns

- Buttons: rounded-lg, primary (bold blue background), hover scales 1.02 with shadow-lg, text bold
- Cards: rounded-lg background, shadow-md on hover, padding-6, border-subtle
- Badges: rounded-full, muted background with foreground text, small padding
- Forms: input with border-subtle, focus ring-primary, label uppercase small

## Motion

- Entrance: Fade-in on page load (0.4s ease-out), cards stagger from top
- Hover: Button shadow-md + scale-102, card subtle lift (shadow increase)
- Decorative: Gradient text accent on hero heading (animated gradient shift)

## Constraints

- No rainbow palettes — core 4 colors (background, card, primary, accent) only
- No opacity fallbacks — maintain AA+ contrast via L/C tuning
- Cards always use card background (0.18), never default background
- Primary accent used only on CTA buttons and form active states (not scattered)
- Dark mode only — no light theme switch needed

## Signature Detail

Bold Space Grotesk headings with tight tracking on hero section + gradient text overlay, setting a premium tech-education tone distinct from generic academy sites.
