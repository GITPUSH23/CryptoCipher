# CryptoVault Design Guidelines

## Design Approach
**Reference-Based Approach**: Futuristic cyber security aesthetic inspired by Stripe's modern minimalism combined with tech-forward products like Linear and Vercel. Core principle: sleek, professional, and technologically advanced without feeling gamified.

## Typography

**Primary Font**: Orbitron (Google Fonts) - Logo and headings
**Secondary Font**: Inter (Google Fonts) - Body text and UI elements

**Hierarchy**:
- Logo: Orbitron, 3xl to 5xl, bold weight
- Page Headings: Orbitron, 2xl to 4xl, semibold
- Section Titles: Orbitron, xl to 2xl, medium
- Body Text: Inter, base to lg, regular
- UI Labels: Inter, sm to base, medium
- Helper Text: Inter, xs to sm, regular

## Layout System

**Spacing Units**: Tailwind primitives of 2, 4, 6, 8, 12, 16, 20, 24
- Tight spacing: p-2, gap-4
- Standard spacing: p-6, gap-8
- Section spacing: py-12 to py-20
- Component margins: m-4, m-8

**Container Widths**: max-w-4xl for main content, max-w-7xl for full sections

## Visual Treatment

**Color Palette** (Specific to user requirements):
- Background: Dark slate/black (#0a0a0f to #1a1a2e)
- Primary Neon: Cyan (#00f0ff, #0ff)
- Secondary Neon: Purple/Magenta (#b026ff, #d946ef)
- Accent: Electric blue (#3b82f6)
- Text: White (#fff) with gray variations (#e5e7eb, #9ca3af)

**Glow Effects**:
- Buttons: box-shadow with cyan/purple glow (0 0 20px rgba(0,240,255,0.5))
- Logo: text-shadow neon glow
- Progress bar: animated glow pulse
- Card borders: subtle neon border with gradient

**Gradients**:
- Hero background: diagonal cyan to purple gradient overlay
- Button backgrounds: subtle cyan-to-purple gradient
- Cards: dark with gradient borders

## Component Library

### Hero Section
Full-viewport height (min-h-screen) with animated crypto-themed background image
- Centered CryptoVault logo with glowing Orbitron text
- Tagline beneath logo (Inter, lg)
- Primary CTA button with glow effect
- Subtle animated grid or circuit pattern overlay

### File Upload Zone
Large, prominent drag-and-drop area with dashed neon border
- Icon: Lock or shield graphic (Material Icons)
- Primary text: "Drop your file here or click to browse"
- File type indicators
- Visual feedback on hover (border glow intensifies)
- Active state when file is dragged over

### Action Buttons
Primary buttons with gradient backgrounds and glow effects
- "Encrypt File" - Cyan primary glow
- "Decrypt File" - Purple primary glow
- Padding: px-8 py-4
- Icons from Material Icons (lock, unlock, download)
- Disabled state: reduced opacity, no glow
- When on images: backdrop-blur-md with semi-transparent background

### Progress Bar
Full-width animated progress indicator
- Track: dark with subtle border
- Fill: animated cyan-to-purple gradient
- Percentage display: Orbitron font, centered above or inside bar
- Glow effect that pulses during operation
- Smooth animation transition

### Information Cards
Dark containers with gradient borders for feature explanations
- AES-GCM security badge
- File format support indicators
- Encryption strength display
- Grid layout: 2-3 columns on desktop, stack on mobile

### Status Indicators
Success/error messaging with appropriate neon colors
- Success: green neon glow (#10b981)
- Error: red neon glow (#ef4444)
- Processing: animated cyan pulse

## Layout Structure

**Landing Page Sections**:
1. Hero with background image and logo (full viewport)
2. Upload Zone (py-16)
3. Features Grid showcasing AES-GCM, client-side encryption, privacy (py-20, 3 columns)
4. How It Works - 3-step process with icons (py-16)
5. Security Badge section highlighting encryption standard (py-12)
6. Footer with minimal branding (py-8)

**Functional Interface**:
- Persistent header with logo
- Central upload/action area (max-w-4xl)
- Side panel or modal for file details and controls
- Progress overlay during operations

## Images

**Hero Background**: Abstract digital cryptocurrency/blockchain visualization with dark tones - think circuit boards, encrypted data streams, or geometric lock patterns. Should be dramatic but not distracting, with overlay gradient to ensure text readability.

**Feature Icons**: Use Material Icons for lock, shield, check-circle, cloud-upload, download, key symbols. All styled with neon cyan or purple fills.

**Security Badge**: Small trust indicator images showing "256-bit AES-GCM" or similar certifications in footer or features section.

## Animations

**Minimal, purposeful animations only**:
- Progress bar fill animation (smooth linear progression)
- Button glow pulse on hover
- File upload zone border glow on drag-over
- Success/error fade-in notifications
- Logo subtle glow pulse (very slow, ambient)

## Accessibility

- Maintain 4.5:1 contrast ratio despite dark theme
- Provide text alternatives for all icons
- Keyboard navigation for all interactive elements
- ARIA labels for progress indicators
- Focus states with neon glow matching theme