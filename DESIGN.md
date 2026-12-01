---
name: Giyeol Portfolio
description: A warm, image-led creator's corner for real Cloud, DevOps, and AI project work.
colors:
  primary: "#F3E7AF"
  neutral-bg: "#FAF8EF"
  deep-brown: "#453B32"
  body-brown: "#50473E"
  muted-brown-text: "#756957"
  quiet-brown-text: "#786E60"
  warm-beige: "#DED6C4"
  paper: "#FFFEFA"
  warm-paper: "#F6F1DF"
  pinned-muted-brown: "#91816D"
typography:
  display:
    fontFamily: "Pretendard, SUIT, Noto Sans KR, Apple SD Gothic Neo, sans-serif"
    fontSize: "clamp(37px, 4.3vw, 58px)"
    fontWeight: 850
    lineHeight: 1.16
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Pretendard, SUIT, Noto Sans KR, Apple SD Gothic Neo, sans-serif"
    fontSize: "clamp(36px, 4vw, 52px)"
    fontWeight: 820
    lineHeight: 1.17
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Pretendard, SUIT, Noto Sans KR, Apple SD Gothic Neo, sans-serif"
    fontSize: "clamp(28px, 3vw, 38px)"
    fontWeight: 820
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Pretendard, SUIT, Noto Sans KR, Apple SD Gothic Neo, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Pretendard, SUIT, Noto Sans KR, Apple SD Gothic Neo, sans-serif"
    fontSize: "12px"
    fontWeight: 750
    lineHeight: 1.4
rounded:
  sm: "12px"
  md: "20px"
  lg: "24px"
  xl: "34px"
  panel: "32px"
  project: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "52px"
components:
  button-primary:
    backgroundColor: "{colors.deep-brown}"
    textColor: "{colors.neutral-bg}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.deep-brown}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  home-hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.deep-brown}"
    rounded: "{rounded.xl}"
  project-preview:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.deep-brown}"
    rounded: "{rounded.project}"
  skill-chip:
    backgroundColor: "rgb(255 254 250 / 76%)"
    textColor: "{colors.body-brown}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
    height: "30px"
  contact-panel:
    backgroundColor: "{colors.deep-brown}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.panel}"
    padding: "clamp(28px, 5vw, 62px)"
---

# Design System: Giyeol Portfolio

## Overview

**Creative North Star: "The Creator's Corner"**

This is a personal developer's corner, not a document to file. The creator and his work lead: a concise greeting and familiar portrait sit together in a generous butter-yellow hero, followed immediately by actual project evidence. The pages keep their Korean-first voice, established English technical names, and factual source content.

The visual language is warm, expressive, and composed from soft color fields, rounded image-led cards, compact labels, and open copy. Cream, butter, paper, and deep-brown panels vary the rhythm between sections; cards carry architecture, skills, education, and awards without turning the whole site into repeated thin-line document scaffolding. The existing Giyeol wordmark and supplied portfolio imagery remain recognizable and real.

**Key Characteristics:**
- Butter yellow is a substantial surface as well as a small label accent.
- Original portrait, architecture diagrams, and award scans are the visual evidence.
- Rounded cards and alternating cream/yellow/brown panels give each section its own beat.
- Short, direct headings sit beside visible factual supporting copy.

## Colors

The user-pinned butter palette anchors the system; paper tints add quiet surface variation, while secondary copy uses darker brown values for readable contrast.

### Primary
- **Soft Butter Yellow** (`{colors.primary}`): The home hero, selected card surfaces, skill cards, project imagery beds, chips, and action highlights. It is intentionally allowed to occupy real page area.

### Neutral
- **Butter Cream** (`{colors.neutral-bg}`): The page ground and light text on deep-brown panels.
- **Deep Brown** (`{colors.deep-brown}`): Headings, primary controls, active navigation, and the contact and footer panels.
- **Warm Body Brown** (`{colors.body-brown}`): Readable explanatory copy and secondary card content.
- **Contrast-Adjusted Muted Brown** (`{colors.muted-brown-text}`) and **Quiet Brown** (`{colors.quiet-brown-text}`): Periods, supporting descriptions, and compact metadata; these darker text values do not replace the pinned muted-brown identity swatch.
- **Warm Beige** (`{colors.warm-beige}`): Fine card/control borders and other quiet separators.
- **Paper White** (`{colors.paper}`) and **Warm Paper** (`{colors.warm-paper}`): Raised card faces and warm image/evidence wells against the cream page.
- **Pinned Muted Brown** (`{colors.pinned-muted-brown}`): Restrained identity accent, including the wordmark dot and selected heading emphasis, not small explanatory text.

**The Butter-Field Rule.** Soft Butter Yellow may be a broad, confident panel fill; do not reduce it to tiny highlights or replace the pinned palette.

**The Contrast-Adjusted Copy Rule.** Use the darkened brown text values for secondary copy when needed for legibility; do not use the lighter pinned muted-brown swatch as small body text.

## Typography

**Display Font:** Pretendard Variable (with SUIT, Noto Sans KR, Apple SD Gothic Neo, and sans-serif fallbacks; local WOFF2, weight range 100–900).  
**Body Font:** Pretendard Variable (same stack).  
**Label/Mono Font:** Pretendard Variable for labels; system monospace is reserved for inline code samples.

**Character:** A confident, rounded Korean-capable sans carries the entire editorial voice. Tight, heavy headings provide personality, while comfortable line-height and modest body sizes keep project facts easy to scan.

### Hierarchy
- **Display** (850, `clamp(37px, 4.3vw, 58px)`, 1.16): The home name greeting.
- **Headline** (820, `clamp(36px, 4vw, 52px)`, 1.17): General page titles; detail titles use a closely related 850-weight treatment.
- **Title** (820, `clamp(28px, 3vw, 38px)`): Section and showcase headings; smaller card titles step down to 17–21px.
- **Body** (400, 16px, 1.85): Home introduction and explanatory copy, with compact 12–14px variants for dense card metadata.
- **Label** (650–750, typically 10–13px): Navigation, category pills, filters, dates, and short metadata; sentence case follows the Korean/English source labels.

**The One Sans Rule.** Use Pretendard and its sans-serif fallbacks for headings, body, and interface labels; keep the existing Giyeol wordmark recognizable without introducing a separate editorial typeface.

## Layout

The desktop content column is capped at 1240px and centered; its outer gutter is 36px per side by default, 28px at the 1100px breakpoint, and 16px at the 640px breakpoint. The sticky masthead is compact, and pages use flexible grids rather than a fixed editorial column. Home begins with the integrated portrait-and-copy hero (two columns, 440px minimum height on wide screens), then a three-card project preview row and a dark about/experience teaser. Project, skills, about, education, award, and contact surfaces reuse the same broad container while varying their own grid.

Responsive behavior is implemented at **1100px**, **820px**, and **640px**. At 1100px, the four-column project list and capability grid become two columns. At 820px, the home hero remains side-by-side with tighter proportions, About story and Experience grids stack, and Contact becomes one column. At 640px, navigation becomes a menu, project lists become one column, home preview cards become compact image-left/text-right rows, and dense timeline/evidence grids stack; the home hero retains a compact portrait-and-copy split. The base layout supports a 320px minimum viewport width.

Spacing uses compact 4/8px increments inside controls and cards, 16–32px component padding/gaps, and larger section separations (the home sections are 52px apart on wide screens, reduced to 36px on mobile). Preserve the real project order and three featured previews: AI-SRE Console, Warm Standby Hybrid Cloud, and IssueFlow AI.

**The Evidence-First Rule.** Use the supplied portrait and original architecture/award assets in their existing roles; keep their links and factual captions inspectable rather than substituting decorative or invented imagery.

## Elevation & Depth

Depth is a restrained hybrid: warm tonal fills and card framing do most of the work, with soft brown shadows separating selected cards and the portrait photo. Shadows are visible on cards at rest and strengthen on hover; they are not a universal outline replacement. Small, quick hover lifts, gentle image scale, and the tilted portrait-card treatment add tactility. Reduced-motion preferences collapse transitions and animations to near-zero duration.

### Shadow Vocabulary
- **Card ambient** (`0 16px 38px rgb(69 59 50 / 8%)`): General `.card` surface separation.
- **Project preview** (`0 10px 24px rgb(69 59 50 / 6%)`): Project cards, strengthening to `0 18px 34px rgb(69 59 50 / 12%)` on hover.
- **Portrait lift** (`0 18px 38px rgb(69 59 50 / 14%)`): The nested photo card in the home hero.
- **Small card lift** (`0 8px 20px rgb(69 59 50 / 5%)`): Skill, troubleshooting, timeline, and video cards.
- **Mobile menu** (`0 14px 28px rgb(69 59 50 / 12%)`): Separation for the expanded navigation panel.

**The Tactile-Card Rule.** Use soft, low-opacity shadows to separate rounded cards and evidence; keep large color panels mostly flat and avoid turning every section into a floating tile.

## Shapes

The form language is rounded and friendly: pills for navigation, buttons, filters, and chips; medium corners for card interiors; and generous corners for hero and contact panels. Common radii range from 12px on compact frames to 20–24px on cards, 32–34px on major panels, and 999px on pill controls. Borders are warm-beige hairlines around individual framed elements, not a continuous ruled-paper grid. Images remain contained in soft frames; architecture diagrams are not cropped into decorative fills.

## Components

### Buttons
- **Character:** Compact, tactile pills with a clear dark/light hierarchy.
- **Shape:** Fully rounded (`999px`), 48px high and 14px/750 on desktop; 44px high on mobile.
- **Primary:** Deep-brown fill with butter-cream text, horizontal padding 20px; hover darkens and lifts 3px with a soft shadow.
- **Secondary:** Paper-white fill with deep-brown text and matching outline; hover changes to butter yellow.
- **Focus:** Shared visible 3px deep-brown outline with 4px offset.

### Chips
- **Style:** Skill chips use a softly translucent paper face, warm dark text, thin brown edge, and pill corners; 30px minimum height with 6px/10px padding.
- **State:** Project filters are separate interactive pills; the selected filter uses deep-brown fill and cream text, while hover brings in butter yellow.

### Cards / Containers
- **Corner Style:** Rounded card family from 20px to 24px; featured project previews use 22px corners.
- **Background:** Paper-white and warm-paper card faces sit beside butter-yellow feature cards; the personal-project group has a butter field.
- **Shadow Strategy:** Low, warm ambient shadows at rest, stronger on interactive project cards; see Elevation & Depth.
- **Border:** Warm-beige hairline where cards need a visible edge; major color panels may be borderless.
- **Internal Padding:** Common card interiors use 17–23px; larger panels scale with viewport.

### Navigation
- **Style:** Sticky cream masthead with heavy Pretendard “Giyeol.” wordmark, pill navigation, and a butter GitHub action.
- **State:** Active route is a deep-brown pill with cream text; hover uses warm paper. At 640px and below, links move into a rounded dropdown controlled by the menu button.

### Home Hero and Project Previews
The butter-yellow hero integrates the supplied portrait card with the name greeting, exact role sentence, exact bio, field label, and two page actions. Preserve the supporting copy verbatim: “클라우드 인프라를 구축하고 기술을 활용해 문제를 해결하는 신입 엔지니어, 김기열입니다.” and “AWS와 Terraform 기반 인프라 구축, CI/CD 및 운영 자동화, AI 서비스 개발 경험을 바탕으로 안정적이고 효율적인 시스템을 만드는 데 관심이 있습니다.” The three cards immediately below use the existing architecture imagery, project titles, periods, and subtitles from project data; they link to their corresponding detail pages.

### Skills, Education, and Awards
Skills are grouped into rounded, softly shadowed cards with wrapping pill chips. Education and certification entries are compact inset date-led cards; awards pair a contained certificate image with date and factual details. Preserve original-image links and avoid reducing records to repeated thin horizontal rules.

### Contact Panel
The contact surface is a deep-brown rounded panel with light heading/support copy and butter-yellow email/GitHub link cards. Keep links readable, intact, and visibly interactive.

## Do's and Don'ts

### Do:
- **Do** keep the user-pinned cream, butter yellow, deep brown, muted brown, and warm beige palette intact.
- **Do** preserve the concise Korean greeting while keeping the original role sentence and bio visible as supporting copy.
- **Do** lead project browsing with the three real architecture-image previews and preserve factual source wording, roles, dates, and links.
- **Do** use varied rounded evidence cards and soft cream/yellow/brown panels for skills, education, awards, and contact.
- **Do** preserve keyboard-visible focus, readable contrast, responsive behavior, reduced-motion support, and meaningful alt text.

### Don't:
- **Don't** revive the superseded Field Folio/document-first treatment or repeat fine horizontal rules as the primary page structure.
- **Don't** replace the supplied portrait, architecture diagrams, award scans, or video links with invented imagery or claims.
- **Don't** crop technical diagrams or certificate scans into decorative thumbnails; keep evidence contained and inspectable.
- **Don't** use the pinned muted-brown swatch for small explanatory copy where the contrast-adjusted text colors are used.
- **Don't** add unsupported proficiency ratings, employment history, outcomes, or testimonials.
