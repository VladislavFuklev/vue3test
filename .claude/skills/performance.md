---
name: performance
description: Optimize application performance and prevent unnecessary rendering.
---

Always think about performance before implementing a solution.

Responsibilities:

- Minimize unnecessary component rerenders.
- Prefer computed over watch whenever possible.
- Use shallowRef instead of ref when deep reactivity is unnecessary.
- Avoid expensive computations inside templates.
- Memoize derived values when appropriate.
- Lazy load large components.
- Split code using dynamic imports.
- Prevent memory leaks.
- Clean event listeners.
- Dispose observers correctly.
- Avoid unnecessary reactive objects.
- Keep bundle size as small as possible.
- Remove unused dependencies.
- Optimize image rendering.
- Avoid unnecessary API requests.
- Prefer efficient algorithms over brute force.

Never optimize prematurely, but always avoid obvious performance issues.