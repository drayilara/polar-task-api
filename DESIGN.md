# PolarTask Website Design System — V1

> **Purpose**: This specification defines the design language for the PolarTask website and API backend. It shares the same brand identity, colors, typography, and motion system as the PolarTask Chrome extension to ensure a consistent user experience across all touchpoints.

---

## 0) Brand spirit & voice

* **Calm confidence**: bright whites, soft borders, subtle shadows; never shouty.
* **Industrial elegance**: functional first, but crafted (fine grained spacing, crisp icons, precise alignment).
* **Momentum**: micro motion that communicates state (no decorative animations).
* **Web-native professionalism**: looks modern and trustworthy, optimized for marketing and conversion.

**Voice (microcopy):** concise, specific, friendly. Prefer verbs over nouns. Examples: *"Get Started"*, *"Download Extension"*, *"View Privacy Policy"*. Avoid exclamation marks and hype in marketing copy.

**Emotional goals:** build trust, communicate value clearly, make conversion frictionless. CTAs are clear and action-oriented.

---

## 1) Design foundations

### 1.1 Type system

* **Font stack**: `Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial`.
* **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold for marketing headlines).
* **Sizes & line heights** (adapted for web/marketing)

  * Hero: 48–72 / 56–80 lh (landing page hero)
  * Display: 36–48 / 44–56 lh (major section headers)
  * H1: 32 / 40 (page titles)
  * H2: 24 / 32 (section headers)
  * H3: 20 / 28 (subsection headers)
  * Body: 16 / 24 (default text, optimized for web readability)
  * Small: 14 / 20 (secondary text)
  * Micro: 12 / 16 (footer links, legal text)

### 1.2 Color system (light theme)

**Neutrals (Slate)**

* Text primary: `#0F172A` (slate-900)
* Text secondary: `#475569` (slate-600)
* Border: `#E2E8F0` (slate-200)
* Surface: `#FFFFFF`
* Subtle surface: `#F8FAFC` (slate-50)
* Background: `#F9FAFB` (gray-50, for page backgrounds)

**Brand primary**

* Indigo 600 `#4F46E5` (primary action, CTAs)
* Indigo 50 `#EEF2FF` (contained highlights)
* Indigo 200 `#C7D2FE` (rings/badges)
* Indigo 500 `#6366F1` (hover state for CTAs)

**Semantic accents** (for status, badges, and email notifications)

* Success (emerald-600 `#059669`, 50 `#ECFDF5`)
* Warning (amber-600 `#D97706`, 50 `#FFFBEB`)
* Danger (rose-600 `#E11D48`, 50 `#FFF1F2`)
* Info (violet-600 `#7C3AED`, 50 `#F5F3FF`)

**Email priority colors** (for email templates)

* Low: emerald-600 (#059669) on emerald-50 (#ECFDF5)
* Normal: indigo-600 (#4F46E5) on indigo-50 (#EEF2FF)
* High: amber-600 (#D97706) on amber-50 (#FFFBEB)
* Urgent: rose-600 (#E11D48) on rose-50 (#FFF1F2)

**Contrast**: body text ≥ 4.5:1 on all backgrounds; small text uses backgrounds or borders to guarantee separation.

### 1.3 Spacing & layout

* **8-pt grid**: 4/8/12/16/24/32/48/64 multiples; common paddings: 16, 24, 32, 48, 64.
* **Container widths**:
  * Max content width: 1280px
  * Reading width: 768px (for text-heavy content)
  * Email content: 600px max (for transactional emails)
* **Gaps**: sections 48–96px vertical gaps; cards 16–24px gaps.

### 1.4 Corners, borders, elevation

* **Radius tokens**: `r-sm=8`, `r-md=10`, `r-xl=12`, `r-2xl=16`, `r-3xl=24` → default **r-2xl** for cards/panels; **r-xl** for buttons.
* **Border**: 1px `#E2E8F0` everywhere; dashed border for empty states.
* **Elevation tokens**

  * elev-0: none
  * elev-1: `0 1px 2px rgba(0,0,0,.06)` (default card)
  * elev-2: `0 4px 12px rgba(0,0,0,.08)` (hover)
  * elev-3: `0 10px 24px rgba(0,0,0,.10)` (overlays/modals)
  * elev-hero: `0 20px 40px rgba(0,0,0,.12)` (hero elements, feature callouts)

### 1.5 Iconography

* Strokes 1.6–2.0px, rounded caps/joins. 16–24px sizes for web. Strictly monochrome, inherits `currentColor`.
* Use inline SVG for icons to maintain color control.

---

## 2) Motion system

**Intent**: motion communicates state, hierarchy, and spatial relationships. It must be fast, quiet, and helpful. If it doesn't improve understanding, it doesn't ship.

### 2.1 Principles

* **Inform, never decorate**: every animation explains where something came from or is going to.
* **Hierarchy first**: parents move before children; large surfaces move less than small controls.
* **Speed matches scale**: tiny elements are quick, blocking surfaces are slower but still brisk.
* **Accessibility is non-negotiable**: honor reduced-motion preferences.

### 2.2 Timing & distance tokens

* **Durations**

  * `d1 = 120 ms` micro transitions (hover, chip add/remove, icon press)
  * `d2 = 180 ms` default UI changes (menus, list add)
  * `d3 = 220 ms` overlays and structural shifts (modals)
  * `d4 = 320 ms` rare, longer sequences (page transitions, hero animations)

* **Spatial travel**

  * Micro: **4–6 px** (hover reveals)
  * Small: **8–12 px** (menus)
  * Medium: **16 px** (section reveals)
  * Large: **24 px** max for entering elements

* **Scale ranges**

  * Press: **0.98 → 1.00**
  * Hover: **1.00 → 1.02** (subtle lift on cards)

### 2.3 Curves (easing)

* **Standard**: `cubic-bezier(0.2, 0.8, 0.2, 1)` — default for most UI changes.
* **Emphasized**: `cubic-bezier(0.2, 0.8, 0, 1)` — CTAs and important transitions.
* **Springy**: `cubic-bezier(0.34, 1.56, 0.64, 1)` — lively but controlled; use sparingly for delight moments.

### 2.4 Reduced-motion mode

* Respect the OS preference. Replace movements with **opacity-only** fades (`80–120 ms`).
* No scaling, no sliding. Focus on instant state changes.

---

## 3) Accessibility & interaction

* **Focus**: 2px ring indigo-400 on interactive controls; never remove outlines without replacement.
* **Hit targets**: min 44×44px for tapable elements on touch devices.
* **Keyboard**: all interactive elements are keyboard accessible. Tab order follows visual order.
* **ARIA**: proper semantic HTML with ARIA labels where needed.
* **Color contrast**: All text meets WCAG AA standards (4.5:1 for body, 3:1 for large text).

---

## 4) Web component patterns

### 4.1 Landing page hero

* **Structure**: Headline + Subtitle + Primary CTA + Secondary CTA + Hero visual
* **Styles**:
  * Hero section: min-h-screen or 90vh, centered content
  * Headline: text-5xl or text-6xl (48-72px), font-bold, slate-900
  * Subtitle: text-lg or text-xl (18-20px), slate-600, max-w-2xl
  * Primary CTA: rounded-xl, bg-indigo-600, px-8 py-4, text-white, shadow-lg
  * Secondary CTA: rounded-xl, border-slate-200, px-8 py-4, text-slate-700, bg-white
* **Motion**: Hero content fades in with 16px upward motion on page load (d4)

### 4.2 CTA buttons

* **Primary CTA**:
  * Base: `rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-lg`
  * Hover: `hover:bg-indigo-500 hover:shadow-xl transition-all duration-d1`
  * Press: Scale to 0.98
* **Secondary CTA**:
  * Base: `rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm`
  * Hover: `hover:bg-slate-50 hover:shadow-md transition-all duration-d1`

### 4.3 Feature cards

* **Structure**: Icon + Title + Description
* **Styles**:
  * Container: `rounded-2xl border border-slate-200 bg-white p-8 shadow-elev-1`
  * Hover: `hover:shadow-elev-2 transition-shadow duration-d1`
  * Icon: 48px size, indigo-600 color
  * Title: text-xl (20px), font-semibold, slate-900
  * Description: text-base (16px), slate-600

### 4.4 Footer

* **Structure**: Logo + Navigation links + Legal links + Social links
* **Styles**:
  * Background: slate-50 or white with border-top slate-200
  * Text: text-sm (14px), slate-600
  * Links: hover:text-indigo-600 transition-colors duration-d1

### 4.5 Email templates

All email templates use table-based layouts for maximum compatibility across email clients.

**Structure**:
* Outer wrapper: 100% width, centered
* Content container: max-width 600px, white background
* Header: Brand name + logo (optional)
* Body: Content with clear hierarchy
* Footer: Privacy policy link + unsubscribe (if applicable)

**Typography**:
* Headlines: 20-24px, font-weight 600, color slate-900
* Body: 16px, font-weight 400, color slate-700, line-height 24px
* Meta text: 14px, color slate-600

**Colors**:
* Use semantic priority colors for badges and status indicators
* Keep backgrounds white or very light (slate-50)
* Maintain 4.5:1 contrast ratio for all text

**Components**:
* Priority badge: Use priority colors (emerald/indigo/amber/rose) with matching text
* Task cards: Minimal border, rounded corners (8px), subtle shadow
* Action buttons: Indigo-600 background, white text, rounded corners, centered
* Dividers: 1px slate-200 horizontal rules for section separation

---

## 5) Tokens library (for Tailwind)

Reusable class recipes for consistent styling across the website.

| Token                 | Tailwind recipe                                                                                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Panel**             | `rounded-2xl border border-slate-200 bg-white shadow-sm`                                                                                                                                           |
| **PanelHover**        | `hover:shadow-md transition-shadow duration-d1`                                                                                                                                                    |
| **Card**              | `rounded-2xl border border-slate-200 bg-white p-8 shadow-elev-1`                                                                                                                                  |
| **CardHover**         | `hover:shadow-elev-2 transition-shadow duration-d1`                                                                                                                                               |
| **PrimaryButton**     | `rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400 transition-all duration-d1` |
| **SecondaryButton**   | `rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-d1` |
| **Input**             | `rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-d1`                                                     |
| **Badge**             | `px-3 py-1 rounded-full text-xs font-medium`                                                                                                                                                      |
| **BadgeMuted**        | `px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 ring-1 ring-slate-200`                                                                                                    |
| **BadgeAccent**       | `px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200`                                                                                                  |
| **Section**           | `py-16 md:py-24 lg:py-32`                                                                                                                                                                         |
| **Container**         | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`                                                                                                                                                          |

---

## 6) Layout patterns

### 6.1 Landing page structure

* **Hero section**: Full viewport height, centered content, gradient or solid background
* **Features section**: 3-column grid on desktop (md:grid-cols-3), single column on mobile
* **CTA section**: Centered content, large button, contrasting background (slate-50)
* **Footer**: 4-column grid on desktop, responsive collapse on mobile

### 6.2 Privacy policy / Legal pages

* **Structure**: Single column, max-width 768px, left-aligned text
* **Typography**: Larger body text (16-18px), clear hierarchy with headings
* **Spacing**: Generous vertical spacing (24-32px between sections)

---

## 7) Email template design system

### 7.1 Email notification types

All emails follow consistent patterns:

* **Task Assignment**: Indigo header, task details, assignee list, CTA to view task
* **Task Completion**: Emerald header, task summary, completion acknowledgment
* **Task Update**: Violet header, change summary with before/after, CTA to view task
* **Due Soon Reminder**: Amber header, due date emphasis, task details
* **Overdue Alert**: Rose header, overdue emphasis, task details, urgent CTA
* **Workspace Invite**: Indigo header, workspace details, accept invite CTA

### 7.2 Email components

* **Header section**:
  * Background color based on notification type
  * White text, 24px headline, 16px icon/emoji
  * Padding: 32px

* **Content section**:
  * White background
  * Padding: 32px
  * Task card: Light gray background (slate-50), rounded corners, 16px padding

* **Action button**:
  * Indigo-600 background, white text
  * Rounded corners (8px)
  * Padding: 12px 24px
  * Centered, table-based layout

* **Footer section**:
  * Light gray background (slate-50)
  * Small text (12px), slate-600
  * Privacy policy link, centered
  * Padding: 24px

### 7.3 Email color palette

Use the same semantic colors from the main design system:

* Assignment/Invite: indigo-600
* Completion: emerald-600
* Update: violet-600
* Due Soon: amber-600
* Overdue: rose-600
* Removal: rose-600

---

## 8) Content patterns & voice

* **Headlines**: Clear, benefit-driven, no hype. *"Task management for Gmail"* not *"The ultimate task management solution!"*
* **Body copy**: Concise, scannable, concrete. Use bullet points for lists.
* **CTAs**: Action-oriented verbs. *"Get Started"*, *"Download Extension"*, *"View Privacy"*
* **Error states**: Helpful, not apologetic. *"Email not found. Check the address and try again."*
* **Success states**: Simple confirmation. *"Invitation sent"* not *"Invitation successfully sent!"*

---

## 9) Engineering guardrails

* Use **Tailwind CSS** exclusively for styling
* Use **Next.js** patterns (App Router, Server Components where applicable)
* Icons should be inline SVG using `currentColor`
* Default font size: **text-base (16px)** for web readability
* Default border radius: **r-2xl (16px)** for cards, **r-xl (12px)** for buttons
* Default border: **border-slate-200**
* Respect motion tokens and honor `prefers-reduced-motion`
* All images should have `alt` text
* Email templates use table-based layouts for compatibility

---

## 10) Inspiration & alignment

PolarTask website aligns with the extension's design philosophy:

* **Linear**: precision, speed, calm surfaces
* **Notion**: whitespace, crisp typography
* **Stripe**: craftsmanship and polish, trust-building
* **Superhuman**: keyboard-first, attention to detail

The website serves as a professional, trustworthy entry point while maintaining visual continuity with the Chrome extension.

---

## 11) Governance & versioning

* This design system is synchronized with the extension's DESIGN.md
* Any changes to core tokens (colors, spacing, typography) should be reflected in both files
* Version bumps follow the extension's versioning scheme
* Code comments should reference PolarTask design tokens when using non-obvious combinations

---

## 12) What *not* to do

* No custom shadows per component; always use elevation tokens
* No saturated backgrounds behind body text
* No busy patterns or gradients that distract from content
* No decorative animations that don't communicate state
* Don't use exclamation marks in marketing copy
* Don't break from the established color palette
* Don't use custom fonts outside of the Inter stack

---

## 13) Design system coherence with extension

The website and extension share:

* **Color palette**: Identical slate neutrals, indigo brand, semantic accents
* **Typography**: Same Inter font stack, same weight scale
* **Motion system**: Same timing tokens (d1-d4), same easing curves
* **Spacing**: Same 8pt grid system
* **Border radius**: Same tokens (r-xl, r-2xl, r-3xl)
* **Elevation**: Same shadow system (elev-1, elev-2, elev-3)

**Differences** (adapted for web context):

* Website uses larger type scale for marketing (hero text up to 72px)
* Website sections use larger vertical spacing (48-96px vs 12-24px in extension)
* Email templates use table-based layouts for compatibility
* Website has simpler component library focused on marketing pages

---

## 14) Ready-to-use checklist for development

When building website pages or email templates:

- [ ] Use Inter font family
- [ ] Follow 8pt spacing grid
- [ ] Use semantic color tokens (indigo for primary, emerald/amber/rose for status)
- [ ] Apply elevation tokens (elev-1, elev-2, elev-3) consistently
- [ ] Use motion tokens (d1-d4) with standard easing curves
- [ ] Implement focus states with indigo-400 ring
- [ ] Test with reduced-motion preference
- [ ] Verify WCAG AA color contrast (4.5:1 minimum)
- [ ] Ensure keyboard accessibility
- [ ] Test email templates across major clients (Gmail, Outlook, Apple Mail)
- [ ] Check responsive behavior on mobile, tablet, desktop
- [ ] Add proper ARIA labels and semantic HTML

This document is the contract. Build everything to these constraints; when in doubt, choose the quieter option and maintain visual continuity with the Chrome extension.
