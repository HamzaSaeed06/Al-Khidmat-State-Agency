# DESIGN SYSTEM

## Visual Identity

**Style**: Premium Modern Luxury + Editorial Real Estate

**Philosophy**: Sophisticated, elegant, professional real estate website that conveys trust, quality, and expertise through refined design and excellent typography.

---

## Color Palette

### Primary Colors

**Backgrounds**:
- `#ffffff` - Pure white
- `#fafaf8` - Warm white (primary background)
- `#f5f5f3` - Soft neutral (secondary background)
- `#f0eeeb` - Warm neutral (subtle sections)

**Typography**:
- `#1a1a1a` - Darkest charcoal (headings)
- `#2d2d2d` - Dark charcoal (body text)
- `#4a4a4a` - Medium gray (secondary text)
- `#6b6b6b` - Light gray (tertiary text)

**Accents**:
- `#c9a961` - Muted gold (primary accent)
- `#b8935f` - Deep gold (hover/active states)
- `#d4b87a` - Light gold (subtle highlights)

**Functional Colors**:
- Success: `#2d6a4f` (dark green)
- Error: `#c1121f` (deep red)
- WhatsApp: `#25D366` (official WhatsApp green)

### Usage Guidelines

- Use warm white backgrounds predominantly
- Reserve gold accents for key CTAs and highlights
- Maintain high contrast for readability
- Use charcoal typography, never pure black
- Backgrounds should feel warm, not clinical

---

## Typography

### Font Families

**Primary Font**: 'Playfair Display' (Serif)
- Use for: Headings, hero titles, section titles
- Weights: 400 (Regular), 600 (SemiBold), 700 (Bold)

**Secondary Font**: 'Inter' (Sans-serif)
- Use for: Body text, navigation, buttons, forms
- Weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold)

**Google Fonts Import**:
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
```

### Type Scale

**Headings**:
- H1 (Hero): 64px / 72px line-height (Desktop), 40px / 48px (Mobile)
- H2 (Section): 48px / 56px line-height (Desktop), 32px / 40px (Mobile)
- H3 (Subsection): 32px / 40px line-height (Desktop), 24px / 32px (Mobile)
- H4: 24px / 32px line-height
- H5: 20px / 28px line-height

**Body Text**:
- Large: 18px / 32px line-height
- Regular: 16px / 28px line-height
- Small: 14px / 24px line-height
- Caption: 12px / 20px line-height

### Typography Principles

- Generous line-height for readability (1.6-1.8 for body text)
- Limit line length (60-80 characters)
- Use font variations for hierarchy, not just size
- Maintain consistent vertical rhythm
- Never use ALL CAPS for long text

---

## Spacing System

**Scale**: Based on 8px grid system

```
4px   - xs   - Micro spacing
8px   - sm   - Tight spacing
16px  - md   - Standard spacing
24px  - lg   - Comfortable spacing
32px  - xl   - Section spacing
48px  - 2xl  - Large section spacing
64px  - 3xl  - Major section spacing
96px  - 4xl  - Extra large spacing
128px - 5xl  - Hero spacing
```

### Application

**Component Spacing**:
- Buttons: 12px 24px (padding)
- Cards: 24px (padding)
- Sections: 80px 0 (desktop), 48px 0 (mobile)
- Container: max-width 1280px, padding 0 24px

**Whitespace**:
- Generous margins between sections
- Breathing room around all elements
- Asymmetric layouts with intentional whitespace
- Never crowd elements together

---

## Layout System

### Grid

**Container**:
- Max-width: 1280px
- Padding: 0 24px (mobile), 0 48px (tablet), 0 64px (desktop)
- Centered with auto margins

**Columns**:
- Desktop: 12-column grid
- Tablet: 8-column grid
- Mobile: 4-column grid
- Gap: 24px

### Breakpoints

```css
/* Mobile First */
@media (min-width: 768px)  { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1440px) { /* Large Desktop */ }
```

### Layout Principles

- **Asymmetry**: Avoid perfectly centered/symmetrical layouts
- **Hierarchy**: Clear visual hierarchy in every section
- **Whitespace**: Use space as a design element
- **Flow**: Natural reading flow, guided eye movement
- **Editorial**: Magazine-style layouts, not generic grids

---

## Components

### Buttons

**Primary Button** (CTA):
```css
background: #c9a961 (gold)
color: #ffffff
padding: 14px 32px
font-size: 16px
font-weight: 500
border-radius: 2px
transition: all 0.3s ease

hover: background: #b8935f
```

**Secondary Button**:
```css
background: transparent
color: #2d2d2d
border: 2px solid #2d2d2d
padding: 14px 32px

hover: background: #2d2d2d, color: #ffffff
```

### Cards

**Property Card**:
- Background: #ffffff
- Border: none
- Box-shadow: 0 4px 16px rgba(0,0,0,0.08)
- Hover: shadow intensifies, image scales
- Padding: 0 (image full-width)
- Border-radius: 4px (subtle)

### Navigation

**Desktop**:
- Height: 80px
- Background: rgba(255,255,255,0.95) with backdrop blur
- Box-shadow: subtle on scroll
- Logo height: 40px
- Link spacing: 32px
- Font-size: 15px, weight: 500

**Mobile**:
- Hamburger menu
- Full-screen overlay
- Slide-in animation
- Logo height: 36px

### Forms

**Input Fields**:
```css
border: 1px solid #d4d4d4
padding: 14px 16px
font-size: 16px
border-radius: 2px
background: #ffffff

focus: border-color: #c9a961, outline: none
error: border-color: #c1121f
```

**Labels**:
- Font-size: 14px
- Font-weight: 500
- Color: #2d2d2d
- Margin-bottom: 8px

---

## Imagery

### Image Treatment

**General Guidelines**:
- High-quality professional photographs only
- Aspect ratios: 16:9, 4:3, 3:2 (maintain consistency per section)
- Lazy loading for performance
- Alt text for accessibility

**Hover Effects**:
```css
transform: scale(1.05)
transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)
filter: brightness(0.9)
```

**Hero Images**:
- Large, impactful architectural photography
- Subtle overlay for text legibility
- Aspect: 2:1 (desktop), 4:3 (mobile)

**Property Images**:
- Consistent sizing within sections
- Professional real estate photography
- No filters or heavy editing

---

## Animations

### Timing Functions

**Standard**: `cubic-bezier(0.4, 0, 0.2, 1)` - Smooth ease-in-out
**Entrance**: `cubic-bezier(0, 0, 0.2, 1)` - Ease-out
**Exit**: `cubic-bezier(0.4, 0, 1, 1)` - Ease-in
**Bounce**: `cubic-bezier(0.68, -0.55, 0.265, 1.55)` - Playful hover

### Duration

- Micro: 150ms (hover states)
- Standard: 300ms (most transitions)
- Complex: 600ms (scroll reveals, slides)
- Hero: 1000ms (entrance animations)

### Scroll Reveal

```css
Initial: opacity: 0, transform: translateY(30px)
Animate: opacity: 1, transform: translateY(0)
Duration: 600ms
Stagger: 100ms between elements
```

### Reduced Motion

Always respect user preferences:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Iconography

**Source**: Lucide Icons (CDN)
**Size**: 24px (standard), 20px (small), 32px (large)
**Stroke Width**: 1.5px
**Color**: Inherits from parent or #2d2d2d

**Common Icons**:
- Menu: `menu`, `x` (close)
- Contact: `mail`, `phone`, `map-pin`
- Social: `message-circle` (WhatsApp)
- Navigation: `arrow-right`, `chevron-down`
- Property: `home`, `map`, `ruler`

---

## Accessibility

### Contrast Ratios
- Body text: Minimum 7:1 (AAA)
- Large text: Minimum 4.5:1 (AA)
- UI elements: Minimum 3:1

### Interactive Elements
- Minimum touch target: 44x44px
- Clear focus indicators
- Keyboard navigable
- ARIA labels where needed

### Semantic HTML
- Proper heading hierarchy
- Descriptive alt text
- Form labels associated with inputs
- Meaningful link text

---

## Responsive Behavior

### Mobile (<768px)
- Single column layouts
- Stacked navigation
- Larger touch targets
- Simplified typography scale
- Reduced spacing
- Full-width images

### Tablet (768px-1024px)
- 2-column layouts where appropriate
- Condensed navigation
- Moderate spacing
- Flexible images

### Desktop (>1024px)
- Multi-column asymmetric layouts
- Full navigation
- Generous spacing
- Large typography
- Sophisticated compositions

---

## Special Elements

### WhatsApp Button

**Fixed Position**:
```css
position: fixed
bottom: 24px
right: 24px
width: 60px
height: 60px
background: #25D366
border-radius: 50%
box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4)
z-index: 1000

hover: transform: scale(1.1)
       box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5)
```

### Footer

- Background: #2d2d2d (dark)
- Text color: #ffffff, #d4d4d4
- Padding: 48px 0
- Logo: white/light version
- Links: subtle hover effect

---

## Best Practices

1. **Consistency**: Use design system values, don't create one-offs
2. **Hierarchy**: Clear visual hierarchy in every view
3. **Whitespace**: More is often better
4. **Performance**: Optimize images, minimize animations
5. **Testing**: Check on real devices, various screen sizes
6. **Accessibility**: Design for everyone
7. **Purposeful Design**: Every element serves a purpose

---

**Maintained by**: Development team
**Last Updated**: Initial design system creation
