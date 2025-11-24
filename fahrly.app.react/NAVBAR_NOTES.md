# FahrlyNavbar Usage Notes

## Import CSS

The CSS file is imported directly in the component:

```tsx
import './fahrly-navbar.css';
```

Make sure both `FahrlyNavbar.tsx` and `fahrly-navbar.css` are in the same directory, or adjust the import path accordingly.

## Icons

The component uses inline SVG icons (Settings and Profile) - no external icon library required. If you prefer to use `lucide-react` instead, you can install it:

```bash
npm install lucide-react
```

Then replace the inline SVGs with:
- `<Settings />` from `lucide-react`
- `<User />` from `lucide-react`

## Design Tokens

All design tokens are defined as CSS variables in `:root`. You can override them globally or scope them to a specific container if needed.

## Integration

Simply import and use the component:

```tsx
import FahrlyNavbar from './FahrlyNavbar';

function App() {
  return (
    <>
      <FahrlyNavbar />
      {/* rest of your app */}
    </>
  );
}
```

The component manages its own state for mobile menu toggle and active tab. In a real app, you'd likely connect `activeTab` to your router's current route.

