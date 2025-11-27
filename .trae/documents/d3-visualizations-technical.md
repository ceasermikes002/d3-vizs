## 1.Architecture design

```mermaid
graph TD
  A[User Browser] --> B[HTML/CSS/JS Frontend]
  B --> C[D3.js Library]
  C --> D[Data Generation Functions]

  subgraph "Frontend Layer"
      B
  end

  subgraph "Visualization Layer"
      C
      D
  end
```

## 2.Technology Description
- Frontend: Vanilla HTML5, CSS3, JavaScript ES6+
- Visualization: D3.js v7
- Build Tool: None (pure client-side implementation)
- Backend: None (all data generated client-side)

## 3.Route definitions
| Route | Purpose |
|-------|---------|
| /index.html | Home page with navigation and project overview |
| /streamgraph.html | Streamgraph visualization with animated data transitions |
| /about.html | Project information and documentation |

## 4.API definitions
No backend APIs required. All data is generated client-side using JavaScript functions.

## 5.Server architecture diagram
No server architecture needed - this is a client-side only application.

## 6.Data model
No persistent data storage. Each visualization generates its own data using JavaScript functions:

### 6.1 Streamgraph Data Model
```javascript
// Generated data structure for streamgraph
const layers = [
  {
    key: 0,
    values: Array.from({length: m}, (_, i) => [y0, y1]) // y0 and y1 define the area
  },
  // ... n layers total
];
```

### 6.2 Data Generation Functions
```javascript
// Bump function for generating realistic random data
function bump(a, n) {
  const x = 1 / (0.1 + Math.random());
  const y = 2 * Math.random() - 0.5;
  const z = 10 / (0.1 + Math.random());
  for (let i = 0; i < n; ++i) {
    const w = (i / n - y) * z;
    a[i] += x * Math.exp(-w * w);
  }
}

// Generate bumps array
function bumps(n, m) {
  const a = [];
  for (let i = 0; i < n; ++i) a[i] = 0;
  for (let i = 0; i < m; ++i) bump(a, n);
  return a;
}
```