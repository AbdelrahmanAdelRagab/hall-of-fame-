# Hall of Chinese Flavors - Restaurant Website

## Overview

Hall of Chinese Flavors is a static restaurant website showcasing an authentic Chinese cuisine restaurant chain across America. The application presents a menu catalog and locations information through an interactive, single-page website with dropdown navigation and AI-generated food photography. Built with vanilla HTML, CSS, and JavaScript, this is a client-side only application with no backend infrastructure or data persistence.

**Recent Updates (Nov 24, 2025)**:
- Added AI-generated images showcasing 5 featured menu dishes
- Integrated restaurant exterior and interior photography
- Implemented responsive image galleries with lazy loading for performance

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: Vanilla JavaScript, HTML5, CSS3
- Pure client-side rendering with no framework dependencies
- Single-page application (SPA) pattern without routing
- Static file serving architecture

**Design Pattern**: Component-based UI structure
- Featured dishes gallery with AI-generated food photography (5 signature items)
- Restaurant showcase section with exterior and interior imagery
- Dropdown components for menu and locations navigation
- Event-driven interaction model using native DOM APIs
- Mobile-responsive design using CSS media queries and viewport meta tags
- Lazy loading images for improved initial page load performance

**Styling Approach**: CSS with gradient-based theming
- Linear gradients for visual depth (red gradient hero, subtle background)
- CSS Grid layouts for responsive image galleries
- Box model styling with flexbox/grid layouts for content organization
- Custom dropdown animations and transitions
- Image cards with hover effects (lift animation for dishes, scale for restaurant images)
- Theme colors centered around traditional Chinese red (#c31432, #d32f2f, #b71c1c) with gold accents (#ffd700)

**State Management**: DOM-based state
- Dropdown visibility controlled through CSS class toggling ('show', 'active')
- No external state management library
- Click-outside detection for dropdown auto-closing

**Interaction Patterns**:
- Mutual exclusivity: Only one dropdown can be open at a time
- Click-outside-to-close functionality for improved UX
- Toggle behavior on button clicks

### File Structure

```
/
├── index.html                      # Main HTML structure, menu content, and image galleries
├── styles.css                      # All styling and visual presentation
├── script.js                       # Interactive dropdown behavior
└── attached_assets/
    └── generated_images/           # AI-generated food and restaurant imagery
        ├── kung_pao_chicken_dish.png
        ├── general_tso's_chicken.png
        ├── chinese_pork_dumplings.png
        ├── shrimp_fried_rice.png
        ├── stir-fried_mixed_vegetables.png
        ├── restaurant_exterior_with_name.png
        └── restaurant_interior_dining_room.png
```

**Rationale**: Simple three-file core structure keeps the codebase maintainable for a static website. Separation of concerns (structure/style/behavior) follows web standards best practices. AI-generated images stored in attached_assets for easy management and potential replacement.

### No Backend Infrastructure

This is a purely static website with:
- No server-side processing
- No database connections
- No API endpoints
- No authentication/authorization systems

**Deployment Model**: Can be served from any static file hosting service (GitHub Pages, Netlify, Vercel, S3, etc.)

## External Dependencies

**None** - This application has zero external dependencies:
- No JavaScript frameworks or libraries
- No CSS frameworks
- No build tools or bundlers
- No package manager (npm/yarn)
- No CDN resources

All functionality is implemented using native browser APIs and standard web technologies.