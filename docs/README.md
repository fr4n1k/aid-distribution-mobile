# Mobile App Documentation

Welcome to the mobile app documentation for the AIDONIC Challenge project.

## 📚 Documentation Index

### General Documentation

- **[JSDoc Guide](./JSDOC_GUIDE.md)** - Comprehensive guide to JSDoc documentation in the project

### Component Documentation

- **[UI Components](../src/components/ui/README.md)** - Reusable UI component library
- **[UI Components Examples](../src/components/ui/example.tsx)** - Live examples of all UI components

## 🏗️ Architecture Overview

### Project Structure

```
mobile/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (Text, Badge, Card, Spinner)
│   │   ├── presentation/    # View components (DistributionCard, ChartsView, etc.)
│   │   └── containers/      # Data-connected components
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript type definitions
│   ├── api/                 # API client and mock data
│   └── app/                 # App routing (Expo Router)
├── docs/                    # Documentation files
└── package.json
```

### Technology Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: Expo Router
- **UI**: Custom component library (inspired by web version)
- **Charts**: react-native-chart-kit
- **Styling**: StyleSheet API (React Native)
- **Mock API**: Mock Service Worker (MSW)

## 🎨 UI Component Library

The project includes a comprehensive UI component library with the following components:

### Components

| Component | Purpose | Props |
|-----------|---------|-------|
| **Text** | Typography with variants | variant, color, weight |
| **Badge** | Status labels | variant, size |
| **Card** | Content containers | title, shadow, padding |
| **Spinner** | Loading indicators | size, label, showLabel, color |

All components are:
- ✅ Fully typed with TypeScript
- ✅ Documented with JSDoc
- ✅ Include usage examples
- ✅ Support React Native styling props

## 🔧 Custom Hooks

### Data Fetching Hooks

- **`useDistributions`** - Fetches and filters distribution list
- **`useDistributionDetail`** - Fetches single distribution details
- **`useChartData`** - Aggregates data for chart visualization

All hooks provide:
- Loading state
- Error handling
- Refresh functionality
- TypeScript types

## 📊 Data Flow

```
API Layer (src/api/)
    ↓
Custom Hooks (src/hooks/)
    ↓
Container Components (src/components/containers/)
    ↓
Presentation Components (src/components/presentation/)
    ↓
UI Components (src/components/ui/)
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
# Start Expo development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

### Linting

```bash
npm run lint
```

## 📝 Code Documentation

All code in the project is documented with JSDoc comments. This provides:

- **IntelliSense** in VS Code and other IDEs
- **Type hints** for function parameters and return values
- **Usage examples** for complex APIs
- **Clear descriptions** of component behavior

To view documentation:
1. Hover over any function/component name in your IDE
2. See the [JSDoc Guide](./JSDOC_GUIDE.md) for more details

## 🧪 Testing

The project uses Mock Service Worker (MSW) for API mocking:

- Mock data: `src/api/mockData.ts`
- MSW handlers: `src/api/handlers.ts`
- Direct mock API: `src/api/index.ts`

## 🎯 Key Features

### Distribution Management
- View list of humanitarian aid distributions
- Filter by region and status
- View detailed distribution information
- Pull-to-refresh support

### Data Visualization
- Pie chart showing distributions by status
- Line chart showing distributions over time
- Responsive chart sizing

### User Experience
- Loading states with animated spinners
- Error handling with clear messages
- Empty states
- Pull-to-refresh functionality
- Smooth animations

## 🔄 State Management

The app uses React hooks for state management:
- **Local state**: `useState` for component-level state
- **Side effects**: `useEffect` for data fetching
- **Custom hooks**: Encapsulated data fetching logic

No external state management library (Redux, MobX, etc.) is used, keeping the architecture simple and focused.

## 🎨 Design System

### Colors

```typescript
// Status Colors
Success: '#10B981' (green-500)
Warning: '#F59E0B' (amber-500)
Error: '#EF4444' (red-500)
Info: '#3B82F6' (blue-500)

// Gray Scale
Gray-900: '#111827'
Gray-800: '#1F2937'
Gray-700: '#374151'
Gray-500: '#6B7280'
Gray-200: '#E5E7EB'
```

### Typography

```typescript
h1: 28px, bold
h2: 24px, semibold
h3: 20px, semibold
body: 16px, normal
label: 14px, medium
caption: 12px, normal
```

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web (via Expo)

## 🤝 Contributing

When contributing to this project:

1. **Add JSDoc comments** to all new functions/components
2. **Follow the existing component patterns**
3. **Use the UI component library** instead of creating custom styles
4. **Add TypeScript types** for all props and return values
5. **Test on multiple platforms** (iOS, Android, Web)

See the [JSDoc Guide](./JSDOC_GUIDE.md) for documentation standards.

## 📖 Further Reading

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [JSDoc Documentation](https://jsdoc.app/)

## 📞 Support

For questions or issues, please:
1. Check existing documentation
2. Review JSDoc comments in the code
3. Consult the team

---

**Last Updated**: December 2025
