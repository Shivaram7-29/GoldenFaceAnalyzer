# Golden Ratio Face Analysis - Design Guidelines

## Design Approach
**Hybrid Approach**: Combining Material Design's visual feedback patterns with custom UI components for face analysis visualization. The dark theme with golden accents creates a premium, scientific aesthetic that aligns with the golden ratio concept itself.

## Core Design Principles
1. **Precision First**: Clear visual hierarchy that emphasizes accuracy and measurement data
2. **Golden Harmony**: Design ratios and spacing that subtly reflect the golden ratio (1.618)
3. **Scientific Elegance**: Professional interface balancing technical functionality with visual sophistication

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, and 16 for consistent rhythm
- Container padding: `px-4 md:px-8`
- Section spacing: `py-12 md:py-16`
- Component gaps: `gap-6 md:gap-8`

**Grid Structure**:
- Main analysis area: Full-width centered with `max-w-7xl`
- Results breakdown: 2-column grid on desktop (`grid-cols-1 lg:grid-cols-2`)
- Measurement cards: Single column stack with generous spacing

## Typography Hierarchy

**Font Selection**: Google Fonts
- Primary: Inter (UI elements, body text) - weights: 400, 500, 600, 700
- Accent: Playfair Display (headings, golden ratio references) - weights: 600, 700

**Type Scale**:
- H1 (Main title): `text-4xl md:text-5xl font-bold` (Playfair Display)
- H2 (Section headers): `text-2xl md:text-3xl font-semibold` (Inter)
- H3 (Card titles): `text-xl font-semibold` (Inter)
- Body: `text-base` (Inter, weight 400)
- Small text/labels: `text-sm` (Inter, weight 500)
- Score display: `text-6xl md:text-7xl font-bold` (Playfair Display)

## Component Library

### Navigation Header
- Fixed top bar with glass morphism effect (backdrop blur)
- Logo/title on left, info/about link on right
- Height: `h-16 md:h-20`
- Padding: `px-6 md:px-12`

### Hero Section
- Centered content, no background image needed
- Title + subtitle + dual CTA buttons (Camera / Upload)
- Max-width: `max-w-4xl mx-auto`
- Vertical padding: `py-16 md:py-24`

### Analysis Interface Card
- Large centered card with rounded corners (`rounded-2xl`)
- Two tabs: "Camera Capture" and "Upload Image"
- Canvas/preview area: Aspect ratio 4:3 or 16:9, minimum height `min-h-[400px]`
- Control buttons below canvas with icon support (Heroicons)

### Face Overlay Visualization
- Semi-transparent overlay on face image
- Measurement lines in golden color with varying opacity
- Numbered landmark points (small circles with labels)
- Legend showing what each measurement represents

### Score Display Section
- Large circular progress indicator or radial gauge
- Score number prominently displayed (0-100)
- Color-coded verdict badge below score
- Smooth number count-up animation on result display

### Measurement Breakdown Cards
- Grid of cards showing individual measurements
- Each card contains:
  - Measurement name (bold heading)
  - Pixel values displayed
  - Formula visualization (e.g., "Width ÷ Height")
  - Calculated ratio vs 1.618
  - Mini progress bar showing deviation from golden ratio
  - Individual score for that measurement
- Cards use subtle gradient borders in golden tones

### Educational Section
- Accordion-style expandable panels or card grid
- Icons from Heroicons to illustrate concepts
- Brief explanations of golden ratio in facial aesthetics
- Historical context and significance

### Upload Zone
- Dashed border drag-and-drop area
- Large cloud upload icon (Heroicons)
- "Drag and drop or click to upload" text
- File type and size limits displayed
- Smooth hover state with scale animation

## Visual Elements

**Icons**: Heroicons (via CDN)
- Camera icon for capture button
- Upload icon for file selection
- Info icon for educational tooltips
- Check/X icons for score verdicts

**Measurement Visualization**:
- Golden colored lines (#D4AF37 equivalent) connecting facial landmarks
- Semi-transparent overlay allowing face visibility
- Numbered points at key landmarks
- Distance measurements labeled in pixels

**Score Color Coding**:
- Excellent (90-100): Green-ish gold
- Good (75-89): Pure gold
- Average (60-74): Amber
- Below Average (<60): Muted gold/gray

## Interaction Patterns

**Button States**:
- Primary buttons: Solid fills with subtle shadow
- Glass buttons on hero: Backdrop blur with border
- Hover: Slight scale (1.02) with smooth transition
- Active: Slight scale down (0.98)

**Loading States**:
- Skeleton screens for analysis in progress
- Spinner with golden accent on primary color
- Progress bar for long operations

**Transitions**:
- Page elements: Fade-in on mount (`opacity-0 to opacity-100`)
- Cards: Slide up on scroll (`translate-y-4 to translate-y-0`)
- Score reveal: Count-up animation over 1.5s
- Minimal use of animations - focus on functional feedback

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column, stacked layout
- Tablet (md:768px): 2-column grids where appropriate
- Desktop (lg:1024px): Full 2-column layouts, larger preview areas

**Mobile Optimizations**:
- Larger touch targets (min 44px height)
- Camera preview fills available width
- Simplified measurement cards (stack vertically)
- Collapsible sections for detailed calculations

## Accessibility

- High contrast text on dark backgrounds
- ARIA labels for all interactive elements
- Keyboard navigation support for all features
- Focus indicators with golden accent ring
- Screen reader announcements for score results
- Alt text for all visual measurement diagrams

## Images

**No large hero images needed** - this is a functional tool, not a marketing page. The focus is on the camera/upload interface and analysis results. Any images will be user-provided faces for analysis.