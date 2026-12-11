# AGENTS.md - Instructions for Future AI Models

## Project Overview

This is the **Al-Khidmat Real Estate Agency** website - a professional, modern luxury real estate website built with HTML5, CSS3, and Vanilla JavaScript.

## Critical Rules

### Technology Stack - NEVER CHANGE
- **HTML5, CSS3, Vanilla JavaScript ONLY**
- NO React, Next.js, TypeScript, Tailwind, Bootstrap, or any framework
- NO external UI libraries (shadcn/ui, Aceternity, Magic UI, etc.)
- Custom CSS for everything
- Google Fonts and Lucide icons are allowed

### Business Information - NEVER MODIFY
- Agency Name: **Al-Khidmat Real Estate Agency**
- Partners: **Yasir Ale Mughal** and **Muhammad Talha**
- Email: alkhidmatstate@gmail.com
- WhatsApp: 03102158718
- Business: Buying and selling houses, plots, shops, and commercial properties

### Brand Assets - PRESERVE ORIGINALS
- **Logo**: `assets/images/logo/logo.jpeg` - NEVER replace or modify
- **Yasir's Photo**: `assets/images/partners/yasir-ale-mughal.jpeg` - Use original
- **Office Photo**: `assets/images/office/office-exterior.jpeg` - Use original
- **Muhammad Talha**: Placeholder image - will be replaced when available
- **Property Photos**: Will be added by client - never use fake property images

### WhatsApp Integration - STRICT RULE
- **EXACTLY ONE** WhatsApp icon on the entire website
- **Position**: Fixed bottom-right corner only
- **Number**: 03102158718
- **Styling**: Green, recognizable WhatsApp icon
- **Behavior**: Opens in new tab
- **NEVER** add WhatsApp buttons to: navbar, hero, footer, property cards, or any other section

### Areas Served - DO NOT INVENT
The areas are visible on the office signboard. Use ONLY the areas listed in `data/areas.js`.
Never add fictional areas.

### Design System - MAINTAIN CONSISTENCY
- **Style**: Premium, modern, luxury, editorial
- **Colors**: Warm white backgrounds, charcoal typography, subtle muted gold accents
- **Typography**: Excellent hierarchy and readability
- **Layout**: Asymmetric editorial layouts with excellent whitespace
- **Animations**: Smooth, lightweight, respects reduced-motion
- **NO**: Generic templates, excessive rounded corners, unnecessary gradients, fake testimonials, random statistics

### Project Structure - DO NOT REORGANIZE

```
alkhidmat-real-estate/
├── index.html (Home)
├── about.html (About Us)
├── contact.html (Contact)
├── css/ (style.css, responsive.css, animations.css)
├── js/ (main.js, navigation.js, interactions.js)
├── data/ (properties.js, areas.js, partners.js)
├── assets/images/ (organized by category)
└── Documentation files (.md)
```

### Before Making Changes

1. **READ** all documentation files first
2. **READ** existing code to understand patterns
3. **VERIFY** changes don't break existing functionality
4. **TEST** all pages after making changes
5. **UPDATE** documentation after significant changes

### Never Do This

- ❌ Rebuild completed work unnecessarily
- ❌ Change the technology stack
- ❌ Add frameworks or libraries
- ❌ Modify business information
- ❌ Replace original brand assets
- ❌ Add multiple WhatsApp buttons
- ❌ Invent property listings or areas
- ❌ Create fake testimonials
- ❌ Add unnecessary complexity

### Always Do This

- ✅ Maintain the premium design aesthetic
- ✅ Keep code clean and organized
- ✅ Preserve separation of concerns (HTML/CSS/JS/Data)
- ✅ Ensure full responsiveness
- ✅ Test on multiple viewports
- ✅ Update documentation after changes
- ✅ Follow existing code patterns

## Working with This Project

When you receive a task:

1. Read `PROJECT_CONTEXT.md` for business requirements
2. Read `DESIGN_SYSTEM.md` for visual guidelines
3. Read `TASKS.md` to see what's completed
4. Read `DECISIONS.md` to understand technical choices
5. Inspect relevant code files
6. Make changes following established patterns
7. Test thoroughly
8. Update documentation

## Communication with Client

- Use clear, professional language
- Explain technical decisions simply
- Never promise features outside the scope
- Always verify requirements before major changes
- Document significant decisions

---

**Remember**: This website represents a real business. Quality, professionalism, and accuracy matter.
