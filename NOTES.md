## Day 5: Caching, Refetching & Stale Data Strategies

### Cache Settings Summary
| Data Type | staleTime | gcTime | refetchOnWindowFocus | Why |
|-----------|-----------|--------|----------------------|-----|
| **Product List** | 60s | 30min | ✅ Yes | Inventory changes often — worth rechecking when user returns |
| **Product Detail** | 5min | 30min | ❌ No | Product info is stable — refetching wastes network |
| **Infinite List** | 2min | 30min | Default | Balance between freshness and network usage |
| **Live Count** | 0s | Default | N/A | Always refetch — polling every 10s |

### Key Concepts Learned
1. **Stale-While-Revalidate:** Show cached data instantly (stale), then refetch in the background (revalidate) if it's past `staleTime`.
2. **Query Lifecycle:**
   - **Fresh** (within `staleTime`) — cached, no refetch
   - **Stale** (past `staleTime`) — shown but refetched in background
   - **Inactive** (no component using it) — kept in memory for `gcTime`
   - **Garbage Collected** (past `gcTime`) — removed from cache
3. **staleTime vs gcTime:**
   - `staleTime` = "How long do I trust this data?" (default 0)
   - `gcTime` = "How long do I keep unused data in memory?" (default 5min)
4. **Refetch triggers** (all toggleable):
   - On mount, on window focus, on reconnect, on interval (polling)
5. **Invalidation vs `setQueryData`:**
   - **Invalidation** — marks stale + refetches (safe, accurate, slower)
   - **setQueryData** — directly patches the cache (instant, needs rollback)

### UI Observations
- After adding a product, the list updates **instantly** (setQueryData) AND refreshes in the background (invalidate).
- Clicking a product → going back → clicking the same product again is **instant** (5-minute cache).
- On the Home page, the "Live Products" counter **pulses yellow** every 10 seconds as it refetches.