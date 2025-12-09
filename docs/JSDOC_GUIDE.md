# JSDoc Documentation Guide

This document provides an overview of the JSDoc documentation added to the mobile project.

## Overview

JSDoc comments have been added throughout the codebase to improve code documentation, IDE support, and developer experience. All major components, hooks, types, and API functions now include comprehensive documentation.

## What is JSDoc?

JSDoc is a documentation generator and comment syntax that provides:
- **IntelliSense/Autocomplete**: Better IDE support with parameter hints
- **Type information**: Enhanced TypeScript integration
- **API documentation**: Clear descriptions of functions and components
- **Usage examples**: Code snippets showing how to use components

## Documentation Coverage

### 1. UI Components (`src/components/ui/`)

All reusable UI components are documented with:
- Component description and purpose
- Props documentation with types
- Usage examples
- Visual behavior notes

**Example:**
```tsx
/**
 * Card component that displays a summary of a distribution.
 * Shows region, status, date, aid type, beneficiaries count, and delivery channel.
 * Clickable to navigate to the distribution details.
 *
 * @example
 * ```tsx
 * <DistributionCard
 *   distribution={distribution}
 *   onPress={() => navigate(`/distribution/${distribution.id}`)}
 * />
 * ```
 */
```

### 2. Presentation Components (`src/components/presentation/`)

Documented components:
- **DistributionCard**: Card displaying distribution summary
- **DistributionList**: List view with loading/error states
- **DistributionDetailView**: Detailed distribution information
- **ChartsView**: Statistical charts and visualizations

### 3. Container Components (`src/components/containers/`)

Documented containers:
- **DistributionListContainer**: Manages list data fetching
- **DistributionDetailContainer**: Manages detail data fetching
- **ChartsContainer**: Manages chart data aggregation

Each includes:
- Purpose and data flow
- Hook integration details
- Usage examples

### 4. Custom Hooks (`src/hooks/`)

All custom hooks include:
- **Purpose**: What the hook does
- **Parameters**: Input parameters with types
- **Return values**: Complete return object documentation
- **Side effects**: Any side effects or dependencies
- **Examples**: Real-world usage patterns

Documented hooks:
- **useDistributions**: Fetches and filters distributions
- **useDistributionDetail**: Fetches single distribution details
- **useChartData**: Aggregates data for charts

**Example:**
```tsx
/**
 * Custom hook for managing distributions data.
 * Fetches distributions from the API with optional filtering,
 * and provides loading, error states, and refresh functionality.
 *
 * @param initialFilters - Optional initial filter values
 * @returns Object containing distributions data, loading state, error state, filters, and helper functions
 *
 * @example
 * ```tsx
 * const { distributions, loading, error, setFilters, refresh } = useDistributions();
 *
 * // With initial filters
 * const { distributions } = useDistributions({ region: 'North America' });
 * ```
 */
```

### 5. Type Definitions (`src/types/`)

All interfaces and types include:
- **Interface/Type description**: What it represents
- **Property documentation**: Description of each field
- **Usage context**: Where and how it's used

Documented types:
- **Distribution**: Main distribution data structure
- **Beneficiary**: Beneficiary information
- **DistributionStatus**: Status enum values

### 6. API & Services (`src/api/`)

API functions and handlers include:
- **Function purpose**: What the function does
- **Parameters**: Input parameters with validation notes
- **Return types**: Response structure
- **Error handling**: Possible errors and exceptions
- **Examples**: API usage patterns

Documented files:
- **api/index.ts**: Main API client
- **api/handlers.ts**: MSW request handlers
- **api/mockData.ts**: Mock data and utilities

## Using JSDoc in Your IDE

### Visual Studio Code

1. Hover over any function/component to see documentation
2. Press `Ctrl+Space` for autocomplete with docs
3. Use `Ctrl+Click` to jump to definition with docs

### WebStorm / IntelliJ

1. Hover over symbols for quick documentation
2. Press `Ctrl+Q` for detailed documentation view
3. Use `Ctrl+B` to navigate with context

## Writing JSDoc Comments

### Component Documentation Template

```tsx
/**
 * Brief description of the component.
 * Additional details about behavior or purpose.
 *
 * @example
 * ```tsx
 * <ComponentName
 *   prop1={value1}
 *   prop2={value2}
 * />
 * ```
 */
export const ComponentName = ({ prop1, prop2 }: Props) => {
  // ...
};
```

### Interface Documentation Template

```tsx
/**
 * Description of what this interface represents
 */
interface MyInterface {
  /** Description of property1 */
  property1: string;
  /** Description of property2 */
  property2: number;
  /** Optional property with description */
  property3?: boolean;
}
```

### Function Documentation Template

```tsx
/**
 * Brief description of what the function does.
 * Additional details about behavior.
 *
 * @param param1 - Description of first parameter
 * @param param2 - Description of second parameter
 * @returns Description of return value
 * @throws {ErrorType} Description of when error is thrown
 *
 * @example
 * ```ts
 * const result = myFunction('value', 123);
 * ```
 */
export function myFunction(param1: string, param2: number): ReturnType {
  // ...
}
```

### Hook Documentation Template

```tsx
/**
 * Brief description of the hook's purpose.
 * Additional details about state management and side effects.
 *
 * @param param - Description of parameter
 * @returns Object containing state and helper functions
 *
 * @example
 * ```tsx
 * const { data, loading, error, refresh } = useMyHook(param);
 *
 * if (loading) return <Spinner />;
 * if (error) return <Error error={error} />;
 *
 * return <DataDisplay data={data} />;
 * ```
 */
export const useMyHook = (param: Type) => {
  // ...
};
```

## Best Practices

### 1. Be Descriptive but Concise
- Explain **what** and **why**, not just **how**
- Avoid redundant information (e.g., "This function returns X" when the return type is obvious)

### 2. Include Examples
- Add `@example` tags for complex APIs
- Show common use cases
- Include edge cases when relevant

### 3. Document Behavior
- Mention side effects
- Note performance considerations
- Explain error conditions

### 4. Keep It Updated
- Update docs when changing functionality
- Remove outdated examples
- Verify links and references

### 5. Use Consistent Format
- Follow the templates above
- Keep similar components documented similarly
- Use consistent terminology

## Additional Resources

- [JSDoc Official Documentation](https://jsdoc.app/)
- [TypeScript JSDoc Reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
- [Google JavaScript Style Guide - Comments](https://google.github.io/styleguide/jsguide.html#jsdoc)

## Maintenance

When adding new code:
1. Add JSDoc comments before committing
2. Include at minimum: description, parameters, return value
3. Add examples for public APIs
4. Update existing docs if modifying behavior

For questions or improvements to documentation standards, please discuss with the team.
