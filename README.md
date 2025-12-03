# Aid Distribution Dashboard - Mobile App

React Native mobile application for managing and visualizing aid distributions using Expo.

## Features

- **Distribution List**: Scrollable list of aid distributions with cards showing key information
- **Distribution Details**: Detailed view of a single distribution with pull-to-refresh
- **Charts & Statistics**: Visual representation of distribution data
  - Pie chart: Distributions by status
  - Line chart: Distributions over time
- **Cross-platform**: Runs on iOS, Android, and Web

## Tech Stack

- **React Native**: Mobile framework
- **Expo**: Development platform and tooling
- **Expo Router**: File-based routing
- **TypeScript**: Type safety
- **React Native Chart Kit**: Chart library for data visualization
- **MSW (Mock Service Worker)**: API mocking and request interception
- **React Hooks**: State management

## Architecture

### Container/Presentation Pattern

The app is structured using the Container/Presentation (Smart/Dumb) pattern:

- **Presentation Components** (`src/components/presentation/`): Pure UI components that receive data via props. They don't contain business logic or state management.

  - `DistributionCard.tsx`: Displays a single distribution card
  - `DistributionList.tsx`: Renders list of distributions with pull-to-refresh
  - `DistributionDetailView.tsx`: Shows detailed distribution information
  - `ChartsView.tsx`: Displays pie and line charts

- **Container Components** (`src/components/containers/`): Smart components that handle business logic, data fetching, and state management.

  - `DistributionListContainer.tsx`: Manages distribution list state
  - `DistributionDetailContainer.tsx`: Handles detail view logic
  - `ChartsContainer.tsx`: Manages chart data processing

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (optional, included in project)

### Installation

1. Install dependencies:

```bash
npm install
```

### Running the App

#### Development Mode

Start the Expo development server:

```bash
npm start
```

This will open the Expo DevTools in your browser. From there, you can:

- Press `i` to open iOS Simulator (macOS only)
- Press `a` to open Android Emulator
- Press `w` to open in web browser
- Scan QR code with Expo Go app on your phone

#### Platform-Specific Commands

**iOS:**

```bash
npm run ios
```

**Android:**

```bash
npm run android
```

**Web:**

```bash
npm run web
```

### Linting

```bash
npm run lint
```

## API Endpoints (Mocked with MSW)

The app uses **Mock Service Worker (MSW)** to intercept and mock API requests. MSW provides realistic API simulation by intercepting fetch requests at the network level. The following REST API endpoints are mocked:

### GET /api/distributions

Returns a list of all distributions, optionally filtered by region or status.

**Query Parameters:**

- `region` (optional): Filter by region
- `status` (optional): Filter by status

**Response:**

```json
{
  "data": [
    {
      "id": "dst-001",
      "region": "West Nile",
      "date": "2025-06-15",
      "status": "Planned",
      "beneficiaries": 1200,
      "aidType": "Food",
      "deliveryChannel": "Vouchers"
    }
  ],
  "total": 12
}
```

### GET /api/distributions/

Returns detailed information about a specific distribution.

**Response:**

```json
{
  "data": {
    "id": "dst-001",
    "region": "West Nile",
    "date": "2025-06-15",
    "status": "Planned",
    "beneficiaries": 1200,
    "aidType": "Food",
    "deliveryChannel": "Vouchers",
    "beneficiaryList": [
      { "id": "bnf-001", "name": "Jane Doe" },
      { "id": "bnf-002", "name": "John Smith" }
    ]
  }
}
```

## Design Decisions & Trade-offs

### Architectural Decisions

1. **Container/Presentation Pattern**: Chosen for clear separation of concerns and improved testability. Makes components reusable and easier to maintain.
2. **Custom Hooks for Data Fetching**: Encapsulates data-fetching logic, making it reusable across different components and easier to test.
3. **Mock API with Delays**: Simulates real API behavior with artificial delays to demonstrate loading states and user experience.
4. **Expo Router**: File-based routing simplifies navigation structure and improves developer experience.

### Trade-offs

1. **MSW for API Mocking**: Using Mock Service Worker (MSW) for consistent API mocking across web and mobile. MSW intercepts fetch requests at the network level, providing a realistic API simulation. Trade-off: Adds initial setup complexity but provides better testing and development experience.
2. **React Native Chart Kit**: Switched from Victory Native to react-native-chart-kit for better stability and performance on mobile. Trade-off: Less customization options compared to Victory, but more reliable for production use.
3. **No State Management Library**: Used React's built-in hooks instead of Redux/MobX. For this app's scope, local state is sufficient. Trade-off: May need refactoring if app grows significantly.
4. **Inline Styles vs Styled Components**: Used StyleSheet.create for performance. Trade-off: Less dynamic styling capabilities, but better performance on mobile.

## Future Enhancements

- Add filters for distributions (region, status)
- Implement search functionality
- Add offline support with local storage
- Implement real API integration
- Add unit and integration tests
- Add error boundaries
- Implement data caching strategy

## Cross-Platform Compatibility

This app runs on:

- **iOS**: iPhone and iPad
- **Android**: Phones and tablets
- **Web**: Desktop and mobile browsers

The UI adapts to different screen sizes and follows platform-specific design guidelines.

## License

This project was created as part of a coding challenge for Aidonic.
