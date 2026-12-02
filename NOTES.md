## Day 4: Pagination & Infinite Scroll Comparison

Tested all three patterns on a phone-sized screen (375px width).

### 1. Numbered Pagination
- **Advantage:** Users can jump to any page, and the Back button works because the page is in the URL.
- **Problem:** On mobile, the page buttons crowd the bottom and users must scroll back up after every page change.

### 2. Load More Button
- **Advantage:** User controls when to load more — feels responsive and simple on mobile.
- **Problem:** The footer gets pushed further and further down as more items load, making it hard to reach.

### 3. Infinite Scroll
- **Advantage:** Feels native and fast; users just scroll. Perfect for browse experiences.
- **Problem:** If the user needs to reach the footer or return to a product, they must scroll endlessly. Also harder for keyboard users.