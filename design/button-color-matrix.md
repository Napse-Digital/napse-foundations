# Button Color Matrix — Napse

> **Authority:** [Creative Engineering Spec](./creative-engineering-spec.md).  
> **Purpose:** prevent duplicate, low-contrast or visually redundant button treatments.

## 1. One action hierarchy

| Priority | Component role | Typical use |
|---|---|---|
| Primary | Filled button | Main conversion action |
| Secondary | Outlined / transparent button | Supporting navigation or secondary action |
| Tertiary | Text link | Low-emphasis navigation or inline action |

Do not display two primary buttons in the same conversion block. A link is not promoted to a button merely to fill space.

## 2. Surface-to-button mapping

| Surface | Primary fill | Primary text | Secondary text | Secondary border |
|---|---|---|---|---|
| Global dark field / Deep Forest | Pale Mint #B2D6C9 | Ink #10201C | Pale Mint #B2D6C9 | Pale Mint at 50–60% |
| Dark Emerald panel | Pale Mint #B2D6C9 | Ink #10201C | Pale Mint #B2D6C9 | Pale Mint at 50–60% |
| Sage / Canvas surface | Deep Forest #081715 | White #FFFFFF | Deep Forest #081715 | Forest #305B4F |
| White surface (rare) | Deep Forest #081715 | White #FFFFFF | Deep Forest #081715 | Forest #305B4F |

A primary button must not use the same color as the surface behind it. Sage/Canvas is the preferred light surface; pure white is rare. White buttons on White/Canvas and Mint buttons on Pale Mint are prohibited.

## 3. State colors

### Primary on dark

| State | Background | Text |
|---|---|---|
| Default | Pale Mint #B2D6C9 | Ink #10201C |
| Hover | Mint #9BC7B8 | Ink #10201C |
| Active / pressed | Sage #6D9E8F | Deep Forest #081715 |
| Focus-visible | Preserve state color | Ink; add a clearly visible outer focus ring |
| Disabled | Muted green/forest tint with reduced emphasis | Deep Forest |
| Loading | Preserve button geometry; show a restrained progress indicator | Ink |

### Primary on light

| State | Background | Text |
|---|---|---|
| Default | Deep Forest #081715 | White #FFFFFF |
| Hover | Dark Emerald #1E443A | White #FFFFFF |
| Active / pressed | Forest #305B4F | White #FFFFFF |
| Focus-visible | Preserve state color | White; add a clearly visible outer focus ring |
| Disabled | Muted Green #556A65 | White at accessible contrast where applicable |
| Loading | Preserve button geometry; show a restrained progress indicator | White |

Secondary and tertiary controls inherit foreground and border colors from the surface context. Do not create new accent colors for button states.

## 4. Geometry

| Property | Desktop | Mobile |
|---|---:|---:|
| Primary height | 52–56 px | 48–52 px |
| Minimum interactive target | 44 × 44 px | 44 × 44 px |
| Horizontal padding | 20–24 px | 18–22 px |
| Radius | 12 px | 12 px |
| Label | Inter 600 | Inter 600 |

Use one radius and one typography treatment across equivalent actions. Do not alternate between pill buttons, small square buttons and high-radius buttons without a component-specific reason.

## 5. Contrast checks

Calculated token contrast:
- Ink #10201C on Pale Mint #B2D6C9: **10.72:1**
- Ink #10201C on Mint #9BC7B8: **9.04:1**
- White #FFFFFF on Deep Forest #081715: **18.36:1**
- White #FFFFFF on Dark Emerald #1E443A: **10.81:1**
- Pale Mint #B2D6C9 on Deep Forest #081715: **11.68:1**

Do not use Accent #348C6F as small white-on-green button text on White/Canvas: White on Accent is 4.10:1, below the 4.5:1 AA threshold for normal text. Always test the actual rendered state on its actual background.

## 6. Rejection checklist

- [ ] No white-filled button on a white surface.
- [ ] No mint-filled button on a pale-mint surface.
- [ ] No primary gradient with multiple competing green stops.
- [ ] No button whose text is too low-contrast for its size.
- [ ] No secondary button that visually competes with the primary.
- [ ] No hover-only information or action.
- [ ] Focus-visible, active, disabled and loading states are specified.
