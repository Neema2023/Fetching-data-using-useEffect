# Week 9 - Day 2: States Gallery (Mini Shop)

This document demonstrates the data-view state machine implemented in the Mini Shop project. Every data view handles `idle`, `loading`, `success`, `empty`, `error`, and `refreshing` states.

## 1. Initial Loading (Skeletons)
*Skeletons match the layout of the real product cards to prevent Cumulative Layout Shift (CLS).*
![Skeleton Loading](./src/assets/images/skeleton.png)

## 2. Success State
*Data loaded successfully.*

![Success State](./src/assets/images/success.png)

## 3. Refreshing State (Keep Previous Data)
*When changing pages or filters, the old data stays visible but faded (`opacity-50`) with `aria-busy="true"` while fetching new data. No layout jump or spinner flash.*

![Refreshing State](./src/assets/images/refreshing.png)

## 4. Empty State (No Results)
*When a search or filter returns zero items, we show a helpful message and a "Clear Search" action.*

![Empty State](./src/assets/images/empty-state.png)

## 5. Error State (Network/API Failure)
*Errors are shown with a plain-language explanation and a recovery action (Try Again).*

![Error State](./src/assets/images/error-state.png)

## 6. Error Boundary (Widget Crash)
*If a specific component (like the Reviews widget) crashes during rendering, the Error Boundary catches it so the rest of the product page stays intact.*

![Error Boundary](./src/assets/images/error-boundary.png)

---

## Reflection & Accessibility Notes

### 1. Preventing Spinner Flashes
Implemented `useDelayedFlag` to only show loaders if the request takes longer than 300ms.

### 2. Accessibility (a11y)
- Added `aria-live="polite"` to announce loading/completion status to screen readers.
- Used `role="alert"` for error states to interrupt the screen reader immediately.
- Used `aria-hidden="true"` on decorative skeleton blocks and icons so they aren't read out loud.
- Added `aria-busy={true}` to the refreshing container.

### 3. Partial Failures
Wrapped the `ReviewsWidget` in its own `<ErrorBoundary>` instead of wrapping the whole app. If the reviews fail to load or crash, the user can still buy the product.

### 4. Empty State Types Covered
- **No Results:** Handled in the search box (`No categories match "xyz"`).
- **First Use / Cleared:** Handled in the Products page (Filter returns no items).