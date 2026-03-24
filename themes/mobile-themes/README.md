# Mobile Themes

Mobile-optimized themes for the Provider SaaS platform.

## Structure

Each mobile theme follows the same structure as web themes but with mobile-specific optimizations:

```
mobile-themes/
├── fashion/
│   ├── theme.json          # Theme configuration
│   ├── styles.css           # Mobile-optimized styles
│   └── components/          # Mobile-specific components
├── restaurant/
├── hospital/
├── school/
├── booking/
└── README.md
```

## Key Differences from Web Themes

1. **Touch-optimized**: Larger touch targets, swipe gestures
2. **Bottom navigation**: Mobile-style bottom tab bar
3. **Responsive images**: Optimized for mobile bandwidth
4. **Offline support**: Service worker for offline functionality
5. **Native-like**: Smooth animations and transitions

## Usage

Mobile themes are automatically selected when the store is accessed from a mobile device. Tenants can also force a specific theme for mobile users from their settings dashboard.
