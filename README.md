# Token Trading Table

A pixel-perfect, high-performance token discovery table built with Next.js 14, TypeScript, and modern React patterns. Features real-time price updates, advanced sorting/filtering, and comprehensive UI components.

## Features

### Core Functionality
- **Real-time Price Updates**: WebSocket-based live price updates with smooth color transitions
- **Advanced Sorting**: Multi-column sorting with visual indicators
- **Tab Navigation**: Filter by token status (New Pairs, Final Stretch, Migrated)
- **Interactive Components**: Popovers, tooltips, modals with rich content
- **Mini Charts**: 24h price trend visualization using Recharts
- **Token Details**: Comprehensive token information with social links

### Technical Highlights
- **Atomic Design Architecture**: Reusable components organized by complexity
- **State Management**: Redux Toolkit for complex state, React Query for server state
- **Performance Optimized**: Memoized components, no layout shifts, <100ms interactions
- **Type Safety**: Strict TypeScript with comprehensive type definitions
- **Loading States**: Skeleton loaders, shimmer effects, progressive loading
- **Error Boundaries**: Graceful error handling with user-friendly fallbacks
- **Accessibility**: Radix UI primitives for WCAG compliance

## Architecture

```
├── app/                      # Next.js App Router
├── components/
│   ├── atoms/               # Basic UI elements (Button, Badge, Tooltip)
│   ├── molecules/           # Composite components (PriceCell, TokenInfo)
│   ├── organisms/           # Complex components (TokenTable, TokenDiscovery)
│   └── providers/           # Context providers (Redux, React Query)
├── lib/
│   ├── hooks/              # Custom React hooks
│   ├── services/           # Business logic (WebSocket, mock data)
│   ├── store/              # Redux store and slices
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions (formatting, cn)
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Component Documentation

### Atoms
- **Button**: CVA-styled button with variants (default, outline, ghost, etc.)
- **Badge**: Status badges with color variants
- **Tooltip**: Radix UI tooltip with animations
- **Popover**: Radix UI popover for contextual content
- **Dialog**: Modal dialog with overlay
- **Skeleton**: Loading placeholder with pulse animation

### Molecules
- **TokenInfo**: Token name, symbol, and verification badge
- **PriceCell**: Price display with flash animations on updates
- **PercentageChange**: Price change indicator with trend icons
- **MiniChart**: Sparkline chart for 24h price history
- **TokenActions**: Action menu with social links and token details
- **TabNavigation**: Tab switcher with counts
- **TableSkeleton**: Loading state for table

### Organisms
- **TokenTable**: Main table with sorting, animations, and interactions
- **TokenDiscovery**: Complete feature with tabs, filters, and WebSocket
- **ErrorBoundary**: Error handling wrapper

## Custom Hooks

- **useTokens**: React Query hook for fetching token data
- **useWebSocket**: WebSocket connection manager for real-time updates
- **usePreviousPrices**: Tracks price changes for flash animations
- **useSortedAndFilteredTokens**: Memoized sorting and filtering logic

## State Management

### Redux Store
- Token data storage
- Sort and filter configuration
- Selected token state

### React Query
- Data fetching with caching
- Automatic refetching
- Loading and error states

## Performance Optimizations

1. **React.memo**: All components memoized to prevent unnecessary re-renders
2. **useMemo**: Expensive computations cached
3. **useCallback**: Event handlers stabilized
4. **Code Splitting**: Dynamic imports for heavy components
5. **Image Optimization**: Next.js Image component with AVIF/WebP
6. **CSS Optimization**: Tailwind CSS with PurgeCSS
7. **Bundle Optimization**: Tree shaking and minification

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **CVA**: Class Variance Authority for component variants
- **Custom Animations**: Fade-in, shimmer, and flash effects
- **Dark Mode**: Full dark mode support
- **Responsive Design**: Mobile-first approach

## Type Safety

Comprehensive TypeScript types for:
- Token data structures
- Sort and filter configurations
- Component props with strict typing
- Redux state and actions
- Hook return types

## Testing & Quality

- ESLint configuration for code quality
- Strict TypeScript mode enabled
- React strict mode for development
- Error boundaries for production stability

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Targets

- Lighthouse Score: ≥90 (mobile & desktop)
- First Contentful Paint: <1.5s
- Time to Interactive: <3.5s
- Cumulative Layout Shift: <0.1
- Interaction Latency: <100ms

## License

MIT

## Acknowledgments

Built with:
- Next.js 14
- React 19
- TypeScript
- Tailwind CSS
- Redux Toolkit
- React Query
- Radix UI
- Recharts
