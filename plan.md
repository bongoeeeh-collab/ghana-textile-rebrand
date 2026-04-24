# Plan: Comprehensive Brand Redesign

The objective is to redesign the entire website making the official GTP color palette (Navy, Gold, Red, Cream) the dominant visual theme.

## 1. Theme & Global Styles Enhancement
- **File**: `src/brand.css`
- **Update**: 
    - Ensure all semantic variables (`--primary`, `--secondary`, `--background`, etc.) are strictly mapped to the brand palette.
    - Set `--background` to the brand's Cream color (`#FAF9F6`) instead of pure white to create a warmer, heritage feel.
    - Set `--foreground` to Navy (`#002366`) for better brand consistency in text.
    - Define a custom utility for "Kente-inspired" gradients and borders.
    - Standardize typography with the serif font for all headings.

## 2. Layout Component Redesign
- **File**: `src/components/layout/Navbar.tsx`
    - Update the navbar to have a more branded feel.
    - Use Navy for the background when scrolled, with Gold accents.
    - Enhance the logo area with a brand-consistent border or shadow.
- **File**: `src/components/layout/Footer.tsx`
    - Strengthen the brand presence with a dual-tone footer (Navy background with Gold accents).
    - Use Red for specific interactive elements or accents.

## 3. Page-Level Redesign
- **File**: `src/pages/Home.tsx`
    - Redesign the Hero section with a branded overlay.
    - Implement alternating section backgrounds (Cream vs Navy).
    - Use Gold for primary buttons and Red for subtle accents.
    - Add decorative brand dividers between sections.
- **Files**: `About.tsx`, `Products.tsx`, `Gallery.tsx`, `Sustainability.tsx`, `Contact.tsx`
    - Systematically update all sections to follow the new Cream/Navy/Gold theme.
    - Update all buttons, cards, and interactive elements to use the brand palette.

## 4. Component Refinement
- Update all Shadcn/UI component usages (Buttons, Cards, Inputs) to align with the dominant Navy/Gold/Cream theme.

## 5. Final Polish & Verification
- Check responsiveness across all devices.
- Verify color contrast for accessibility (especially Navy on Cream and Gold on Navy).
- Run `validate_build` to ensure no regressions.
