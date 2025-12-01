# SOLUTION.md

## Approach & Trade-offs

### Backend
- **Async I/O:** Replaced all blocking `fs.readFileSync`/`fs.writeFileSync` with async `fs.promises` in `items.js` for non-blocking performance.
- **Pagination & Search:** `/api/items` now supports `limit`, `page`, and `q` query params for efficient server-side filtering and paging.
- **Stats Caching:** `/api/stats` caches results and invalidates on file change using `fs.watchFile`, reducing unnecessary recalculation.
- **Testing:** Added Jest + Supertest tests for items routes (happy path and error cases).

### Frontend
- **Memory Leak Fix:** `Items.js` now aborts fetch on unmount to prevent setState after unmount.
- **Pagination & Search:** UI supports search and paginated navigation, passing params to backend.
- **Virtualization:** Integrated `react-window` for efficient rendering of large lists.
- **Polish:** Added basic loading state and accessible search input.

### Trade-offs
- **Cache Invalidation:** File watch is simple but may not scale for distributed/multi-process setups.
- **Pagination:** No total count/last page info returned; could be improved for better UX.
- **Validation:** POST /api/items still lacks payload validation (intentional per assessment prompt).

## How to Test
- Run `npm test` in `backend` for API tests.
- Run `npm start` in both `backend` and `frontend`.
- Interact with the UI: search, paginate, and observe smooth scrolling.

---

If you need more details or want further improvements (e.g., input validation, more tests, advanced UI polish), let me know!
