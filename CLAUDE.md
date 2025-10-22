# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 API backend for **PolarTask**, a task management Chrome extension for Gmail. The project handles transactional email notifications and Slack integrations for user support/feedback.

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production with Turbopack
npm run build

# Start production server
npm start
```

## Specialized Agents

This project uses custom Claude Code agents for design and UI work, located in `.claude/agents/`:

### design-review (`/design-review`)

Conducts comprehensive design reviews on front-end PRs and UI changes using Playwright MCP for automated testing.

**When to use:**
- Reviewing pull requests that modify UI components, styles, or user-facing features
- Verifying visual consistency and accessibility compliance (WCAG 2.1 AA)
- Testing responsive design across different viewports (desktop, tablet, mobile)
- Ensuring new UI changes meet world-class design standards

**Key capabilities:**
- **7-Phase Review Process**: Interaction testing → Responsiveness → Visual polish → Accessibility → Robustness → Code health → Content review
- **Playwright MCP Integration**: Automated browser testing with viewport resizing, screenshots, DOM snapshots, and console monitoring
- **Evidence-Based Feedback**: Categorized findings (Blocker, High-Priority, Medium-Priority, Nitpick) with screenshots

**Example invocations:**
- `/design-review` when reviewing a PR
- "Review the design changes in PR 234"
- "Test the new landing page for accessibility and responsiveness"

**Playwright MCP tools available:**
- `mcp__playwright__browser_navigate` - Navigate to URLs
- `mcp__playwright__browser_click/type/select_option` - Interact with elements
- `mcp__playwright__browser_take_screenshot` - Capture visual evidence
- `mcp__playwright__browser_resize` - Test different viewports
- `mcp__playwright__browser_snapshot` - Analyze DOM structure
- `mcp__playwright__browser_console_messages` - Check for errors

### premium-ui-designer (`/premium-ui-designer`)

Creates or enhances user interfaces with premium design aesthetics, sophisticated animations, and high-end visual polish.

**When to use:**
- Upgrading basic components to have a more premium, polished feel
- Building landing pages that convey trust and premium quality
- Adding sophisticated animations and micro-interactions
- Transforming ordinary interfaces into extraordinary experiences

**Key capabilities:**
- **Visual Hierarchy & Typography**: Sophisticated typography scales, premium color palettes with gradients and depth
- **Premium Animations**: Smooth transitions, micro-interactions, entrance animations, scroll-triggered effects
- **Advanced Styling**: Glassmorphism, sophisticated shadow systems, modern layout techniques (CSS Grid, Flexbox)
- **Component Enhancement**: Transform basic components with enhanced styling, loading states, form interactions
- **Performance & Accessibility**: Maintains standards while implementing sophisticated effects, respects `prefers-reduced-motion`

**Example invocations:**
- `/premium-ui-designer` when enhancing UI
- "Make the landing page feel more premium and expensive"
- "Add sophisticated animations to these button components"
- "Enhance the form styling with floating labels and premium interactions"

**Design philosophy:**
- Subtle sophistication over flashy effects
- Purposeful animations that enhance rather than distract
- Balance visual quality with performance
- Every interface should feel like a premium product

## Architecture

### Project Structure

```
app/
├── api/
│   ├── emails/          # Email notification endpoints
│   │   ├── send-invite/
│   │   ├── send-batch-invite/
│   │   ├── send-task-notification/
│   │   ├── send-task-update/
│   │   ├── send-task-completion/
│   │   └── send-task-schedule/
│   └── slack/
│       └── send-notification/
├── privacy/             # Privacy policy page
└── page.tsx            # Landing page

lib/
├── resend-client.ts    # Resend singleton client
├── slack.ts            # Slack message formatting
└── email-templates/    # HTML email template generators
    ├── task-assignment-html.ts
    └── invite-html.ts
```

### Email System

All email notifications use **Resend** API through a singleton client (`lib/resend-client.ts`). Email templates are pure TypeScript functions that return HTML strings using table-based layouts for email client compatibility.

**Email Template Functions:**
- `taskAssignmentEmailHtml()` - Task assignment/removal notifications
- `taskCompletionEmailHtml()` - Task completion notifications
- `taskUpdateEmailHtml()` - Task change notifications with detailed change tracking
- `taskDueSoonEmailHtml()` - Due date reminder (24 hours before)
- `taskOverdueEmailHtml()` - Overdue task alerts
- `inviteEmailHtml()` - Workspace invitation emails

All emails use:
- Sender: `Sodiq <sodiq@polartask.cc>`
- Tailwind-inspired color system (indigo-600, emerald-600, amber-600, rose-600, etc.)
- Responsive table-based HTML layout
- Consistent footer with privacy policy link

### API Endpoint Patterns

All API routes follow a consistent pattern:

```typescript
export async function POST(request: NextRequest) {
  try {
    const { field1, field2 } = await request.json()

    console.log('[route-name] Log message:', field1)

    const { data, error } = await resend.emails.send({ ... })

    if (error) {
      console.error('[route-name] Resend error:', error)
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[route-name] Success:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[route-name] Error:', error?.message || error)
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to...' },
      { status: 500 }
    )
  }
}
```

**Response Format:**
- Success: `{ ok: true, emailId?: string | null }`
- Error: `{ ok: false, error: string }`

**Logging Convention:**
- Use route-based prefixes: `[send-invite]`, `[send-task-update]`, `[slack]`
- Log before sending and after success/failure

### Slack Integration

The `/api/slack/send-notification` endpoint formats support and feedback messages using Slack's Block Kit API. Messages include:
- User information (authenticated or anonymous)
- Workspace context
- Technical metadata (extension version, platform, browser, screen resolution)
- Request/Feedback ID for tracking

Slack webhooks are configured via environment variables:
- `SLACK_SUPPORT_URL` - Support requests
- `SLACK_FEEDBACK_URL` - User feedback

### TypeScript Configuration

- Path alias: `@/*` maps to project root
- Target: ES2017
- Strict mode enabled
- Next.js plugin integration for App Router types

### Environment Variables

Required:
- `RESEND_API_KEY` - Resend API authentication
- `SLACK_SUPPORT_URL` - Slack webhook for support
- `SLACK_FEEDBACK_URL` - Slack webhook for feedback
- `CHROME_STORE_URL` - Chrome Web Store URL for extension

## Design System

PolarTask website and email templates follow the PolarTask Design System, which ensures visual consistency with the Chrome extension. The complete design specification is in `DESIGN.md`.

### Key Design Principles

* **Calm confidence**: bright whites, soft borders, subtle shadows; never shouty
* **Industrial elegance**: functional first, but crafted with precise spacing and alignment
* **Momentum**: micro motion that communicates state (no decorative animations)
* **Web-native professionalism**: optimized for marketing and conversion

### Core Design Tokens

**Colors (from DESIGN.md):**
- Neutrals: Slate palette (slate-50 to slate-900)
- Brand primary: Indigo-600 (#4F46E5)
- Semantic accents: emerald-600 (success), amber-600 (warning), rose-600 (danger), violet-600 (info)

**Typography:**
- Font stack: Inter, ui-sans-serif, system-ui, -apple-system
- Weights: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold for marketing)
- Base size: 16px for web readability

**Spacing:**
- 8pt grid: 4/8/12/16/24/32/48/64
- Container max-width: 1280px
- Email max-width: 600px

**Motion:**
- d1: 120ms (micro transitions)
- d2: 180ms (UI changes)
- d3: 220ms (overlays)
- d4: 320ms (page transitions)
- Easing: cubic-bezier(0.2, 0.8, 0.2, 1) for standard transitions

### Email Template Design System

All email templates use a unified color palette and priority system:

**Priority Colors:**
- Low: emerald-600 (#059669) on emerald-50 (#ECFDF5)
- Normal: indigo-600 (#4F46E5) on indigo-50 (#EEF2FF)
- High: amber-600 (#D97706) on amber-50 (#FFFBEB)
- Urgent: rose-600 (#E11D48) on rose-50 (#FFF1F2)

**Notification Headers:**
- Task Assignment/Removal: indigo-600 / rose-600
- Task Completion: emerald-600
- Task Updates: violet-600 (#7C3AED)
- Due Soon: amber-600
- Overdue: rose-600

**Email Structure (from DESIGN.md):**
- Table-based layouts for maximum email client compatibility
- Max width: 600px, centered
- Components: Header (with semantic color), Content (white background), Action button (indigo-600), Footer (slate-50)
- Typography: 16px body, 20-24px headlines, 14px meta text
- Maintain 4.5:1 contrast ratio for all text

See `DESIGN.md` for complete email template specifications and component patterns.

**Testing email templates:** While email clients don't support modern web features like Playwright testing, you can use the `/design-review` agent to test the email preview rendering in a browser environment, verify visual consistency with the design system, check color contrast ratios, and ensure content clarity. For actual email client testing, use tools like Litmus or Email on Acid.

## Landing Page

The landing page (`app/page.tsx`) is a static marketing page for PolarTask with:
- Minimal design with Tailwind CSS
- Call-to-action to Chrome Web Store
- Links to privacy policy and contact email

**Design enhancements:** Use the `/premium-ui-designer` agent when upgrading the landing page with sophisticated animations, premium styling, or enhanced visual polish. Use the `/design-review` agent to test responsiveness, accessibility, and visual consistency across devices.
