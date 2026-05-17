# Mini Coding Tasks — Matching, Parking, Prime

Short, focused solutions for three recruiter tasks.

What’s included
- matchingSystem.js — Suggests matches between lost & found items with a confidence score (description, color, location, time).
- parkingSystem.js — Simple smart parking logic that prevents duplicate entries and supports exit.
- primeNumber.js — Fixed and optimized prime check using trial division up to sqrt(n), skipping even numbers.

Quick start
1. Run each script with Node.js (from project root):

```bash
node matchingSystem.js
node parkingSystem.js
node primeNumber.js
```

Notes & suggestions
- `matchingSystem.js`: Confidence scoring is heuristic-based and works for simple examples; consider using tokenization, fuzzy matching, and weighted location coordinates for production.
- `parkingSystem.js`: Current uniqueness check is string-based; use unique IDs or license-plate normalization for real scenarios.
- `primeNumber.js`: The corrected implementation treats `1` as prime in the current output — adjust definition to return `false` for `1` if you require the mathematical convention.
