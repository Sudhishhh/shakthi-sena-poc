---
name: Sovereign Shield
colors:
  surface: '#f9f9ff'
  surface-dim: '#d9dae0'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3fa'
  surface-container: '#ededf4'
  surface-container-high: '#e7e8ef'
  surface-container-highest: '#e1e2e9'
  on-surface: '#191c20'
  on-surface-variant: '#414751'
  inverse-surface: '#2e3036'
  inverse-on-surface: '#eff0f7'
  outline: '#717782'
  outline-variant: '#c1c7d3'
  surface-tint: '#0160aa'
  primary: '#0160a9'
  on-primary: '#ffffff'
  primary-container: '#3279c4'
  on-primary-container: '#000510'
  inverse-primary: '#a2c9ff'
  secondary: '#4b607d'
  on-secondary: '#ffffff'
  secondary-container: '#c6dbfe'
  on-secondary-container: '#4b607e'
  tertiary: '#894d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#ac6307'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d3e4ff'
  primary-fixed-dim: '#a2c9ff'
  on-primary-fixed: '#001c38'
  on-primary-fixed-variant: '#004882'
  secondary-fixed: '#d3e3ff'
  secondary-fixed-dim: '#b2c8ea'
  on-secondary-fixed: '#031c37'
  on-secondary-fixed-variant: '#334864'
  tertiary-fixed: '#ffdcc0'
  tertiary-fixed-dim: '#ffb876'
  on-tertiary-fixed: '#2d1600'
  on-tertiary-fixed-variant: '#6b3b00'
  background: '#f9f9ff'
  on-background: '#191c20'
  surface-variant: '#e1e2e9'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 3rem
    fontWeight: '800'
    lineHeight: 3.5rem
    letterSpacing: -0.025em
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  space-2xs: 0.25rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 2.5rem
  space-3xl: 3.5rem
  space-4xl: 5rem
  container-max: 80rem
  sidebar-width: 16rem
---

## Brand & Style

This design system establishes a high-trust, mission-critical digital ecosystem for an Indian national cybersecurity awareness, training, and community platform. The visual aesthetic fuses crisp governmental authority with energetic gamified learning. It addresses two distinct user profiles simultaneously: everyday citizens (laypersons, students, and seniors needing intuitive scam defense and digestible digital safety habits) and technical practitioners (cybersecurity analysts, ethical hackers, and institutional administrators commanding incident streams and rigorous role-based modules).

### Design Style: Sovereign Civic Modernism
The platform uses a disciplined, contemporary modern design movement rooted in high-density clarity, structured architectural grids, and tactical clarity:
- **Clean Architectural Canvases:** Pure neutral surfaces layered over subtle cool-slate chassis elements provide an uncluttered backdrop for complex analytical data and scenario-based courses.
- **National Tricolor Dignity:** Vibrant accents, Ashoka Navy Blue, and Deep India Emerald are deployed not as decorative paint, but as semantic markers—action, structural authority, and cryptographic verification.
- **Utilitarian Hierarchy:** High typographic scale contrast, visible operational status indicators, and modular data containers ensure that complex cybersecurity scenarios remain frictionless for beginners while remaining operationally dense for security professionals.

## Colors

The color palette adapts the Indian national tricolor into a hardened, high-contrast digital identity:

- **Primary Blue (`#3279c4`):** The primary brand anchor. Used for primary chrome, authoritative typography, persistent navigation frameworks, and critical telemetry headers. Represents institutional legitimacy, cryptographic resilience, and vigilance.
- **Secondary Tone (`#637897`):** The catalytic secondary color. Used exclusively for high-intent user interactions, gamified XP highlights, call-to-action triggers, and critical platform-wide advisories. It provides high contrast against dark navy and crisp white without visual fatigue.
- **Tertiary Accent (`#a65e00`):** The tertiary validation color. Reserved for verified user badges, solved scenario states, cryptographic authentication tokens, positive streak counts, and correct quiz selections.
- **Neutral Scale (`#75777d`, `#F8FAFC`, `#FFFFFF`):** High-legibility neutral scale engineered to prevent eyestrain across long-form community discussions and training materials.

### Color Governance Rules
1. Never combine secondary and tertiary text in adjacent UI nodes; keep them visually decoupled through primary or neutral borders.
2. Threat alerts (`#DC2626`) and Scam Watch warnings (`#B45309`) must utilize dedicated light tinted surfaces (`#FEF2F2` and `#FEFCE8`) to preserve immediate scanning velocity.
3. Dark Chrome surfaces are isolated to sidebars, incident consoles, and navigation rails to focus attention on content.

## Typography

The typographic system utilizes a paired dual-engine approach designed for rigorous technical accuracy and direct civic accessibility:

- **Headlines & Structural Titles:** Handled by **Plus Jakarta Sans**. Its geometric precision, clear aperture openings, and modern weights deliver an authoritative yet welcoming civic tone.
- **Body & Operational Labels:** Driven by **Inter**. Chosen for its optimized x-height, screen-level legibility, and disambiguation of tricky character sets (such as `1`, `l`, and `I`), which is critical for cybersecurity keys, verification codes, and scenario details.
- **Technical Telemetry & Hashes:** Delegated to **JetBrains Mono** for token snippets, terminal outputs, invite keys, and network parameters.

### Typographic Governance Rules
1. **Case Discipline:** Micro labels (`label-sm`) and category chips must always render in uppercase with positive letter spacing (`0.06em`) to preserve legibility at sub-12px scales.
2. **Numbers & Stats:** Gamification indicators (XP, ranks, streaks) use `Plus Jakarta Sans` semi-bold or bold to reinforce impact and confidence.
3. **Paragraph Measure:** Restrict body text width to between 60 and 72 characters per line within course scenarios and forum discussions to reduce cognitive fatigue.

## Layout & Spacing

The layout is built on an **8-point geometric scale** using an architectural fixed-width centered grid with a persistent left application control rail.

### Breakpoint Matrix
- **Desktop (1280px and wider):** Fixed 256px (`16rem`) persistent navigation rail; main stage dynamically fills with a maximum container threshold of 1280px (`80rem`). Features 12-column grid tracks with 32px gutters.
- **Tablet (768px – 1279px):** Collapsible navigation drawer; 8-column layout with 24px gutters and 24px outer horizontal safe margins.
- **Mobile (< 768px):** Single-column stacked flow with a sticky bottom action bar or compact top app header. Grid uses 4 columns with 16px gutters and 16px page margins.

### Vertical Rhythm & Layout Density
- Content is grouped in visual cards to ensure clear separation between distinct cybersecurity items, incident feeds, and training topics.
- Sections sit 40px (`space-2xl`) apart on mobile and scale to 56px (`space-3xl`) on desktop views.
- Dense data dashboards (such as leaderboard tables and security event queues) drop from standard padding (`space-lg`) to compact padding (`space-sm`) to support high-density scanning.

## Elevation & Depth

Visual hierarchy uses a refined system of crisp boundaries paired with soft, directional lighting. This approach maintains structural order without visual clutter:

### Elevation Hierarchy
- **Canvas Base (Level 0):** Pure crisp white (`#FFFFFF`) or tinted slate surface (`#F8FAFC`). Completely flat with no shadow.
- **Card Tier 1 (Resting Component):** Base white panels anchored by an ultra-crisp hairline border (`1px solid #E2E8F0`). Shadow: `0 1px 3px 0 rgba(10, 37, 64, 0.04), 0 1px 2px -1px rgba(10, 37, 64, 0.02)`.
- **Card Tier 2 (Hover & Interactive Focus):** Triggered on hovering over interactive modules, courses, and forum threads. Elevates via: `0 8px 20px -4px rgba(10, 37, 64, 0.08), 0 4px 8px -2px rgba(10, 37, 64, 0.04)`, with border tint shifting to `#CBD5E1`.
- **Flyout & Overlay Panels (Level 3):** Dropdowns, search filters, and share menus. Shadow: `0 12px 28px -6px rgba(10, 37, 64, 0.12), 0 6px 12px -4px rgba(10, 37, 64, 0.06)`.
- **Critical Dialogs & Modals (Level 4):** Anchored with a solid backdrop overlay (`rgba(6, 24, 43, 0.50)`). Modal elevation uses deep ambient diffusion: `0 24px 48px -12px rgba(10, 37, 64, 0.22)`.

### Tactical Inset Boundaries
Instead of heavy, saturated drop shadows, interactive selected states (such as active account types or selected quiz options) rely on a crisp inset border: `box-shadow: inset 0 0 0 2px #3279c4` or `box-shadow: inset 0 0 0 2px #637897`. This treatment maintains precise layout dimensions and clear visual feedback.

## Shapes

The design system uses a balanced **Level 2 (Rounded)** shape rhythm. This provides clean visual discipline for technical cybersecurity tools, while rounded touches keep the platform inviting for new learners.

### Shape Geometry Rules
- **Form Inputs, Selects & Standard Buttons:** `0.5rem` (`8px`) radius. Balances tactile clickability with structured alignment.
- **Cards, Scenario Containers & Modals:** `0.75rem` (`12px`) to `1rem` (`16px`) radius. Creates soft, readable focus areas for interactive course challenges.
- **Pills, Gamification Badges & Avatar Containers:** Fully circular / pill-shaped (`9999px`). Reserved for user status tags, verification pins, XP count indicators, and round profile avatars.
- **Telemetry Indicators & Technical Snippets:** Tighter `0.25rem` (`4px`) radius for code blocks, streak meters, and terminal prompts.

## Components

### 1. Buttons
- **Primary Action (CTA):** Background `#3279c4`, text `#FFFFFF`, bold font weight. On hover, shifts with subtle elevation. Used for primary goals: "Start Course", "Submit Answer", "Join Sena".
- **Authoritative Action (Secondary):** Background `#637897`, text `#FFFFFF`. Used for organizational dashboard controls, incident reports, and downloads.
- **Secondary (Outline):** Background transparent, border `1px solid #CBD5E1`, text `#3279c4`. Hover shifts to `#F8FAFC` background with a `#3279c4` border.
- **Ghost/Tertiary:** Background transparent, text `#3279c4`. Hover transitions to `#F0F4FA`.

### 2. Form Inputs & Selectors
- **Default State:** Background `#FFFFFF`, border `1px solid #CBD5E1`, border-radius `0.5rem`, text `#1E293B`. Placeholder text in `#94A3B8`.
- **Focus State:** Border shifts to `#3279c4`, paired with an outer focus ring.
- **Validation Error:** Border changes to `#DC2626`, accompanied by an error text string and warning icon below the field.

### 3. Verification Badges & XP Chips
- **Verified / Solved Badges:** Background `#F0FDF4`, border `1px solid #BBF7D0`, text `#15803D`, font size `label-sm`. Accompanied by a solid checkmark icon.
- **Gamification XP Pill:** Background `#FFF4EC`, border `1px solid #FED7AA`, text `#a65e00`.
- **Forum Category Chips:** Tinted background, text `#3279c4`.

### 4. Cards & Scenarios
- **Course & Scenario Cards:** Clean white surface, `1px solid #E2E8F0` border, `16px` border-radius. Top status badge indicates difficulty rating alongside earned XP rewards.
- **Forum Post Card:** Question formats feature a prominent left accent border: `4px solid #3279c4`. Open discussion formats feature a left accent border: `4px solid #637897`. Contains vote tally controls, author trust badges, and relative timestamps.

### 5. Checkboxes, Radio Controls & Toggles
- **Checkboxes & Radios:** Unchecked border `1.5px solid #94A3B8`. Checked fill `#3279c4` with high-contrast `#FFFFFF` check/dot indicator.
- **Toggle Switches:** Track width 44px, height 24px. Unchecked track `#CBD5E1`. Active track `#637897`. Switch knob `#FFFFFF` with micro shadow.

### 6. Scam Alert Ticker & Community Advisories
- Floating or fixed banner with a light amber surface (`#FEFCE8`), an accent border (`#FDE047`), and sharp dark amber text (`#92400E`). Houses a high-visibility pulsing amber dot alongside active emergency threat advisories.