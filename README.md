# University Course Management System (JavaScript)

This project simulates a small university grading system using:
- Asynchronous callbacks (setTimeout + callback)
- ES6 classes
- Object property descriptors (immutable `id`)
- Array manipulation (map/filter/reduce)

## Files
- `models.js` : Student class (immutable id + methods)
- `database.js` : Simulated async API (fetchStudents)
- `analytics.js` : Reporting functions (average, top student, filtering)
- `main.js` : Runs everything and prints the report

## How to Run (Node.js)

### Option A (Recommended): use ES Modules
1) Put the 4 files in one folder
2) Create a `package.json` in the same folder with:
```json
{ "type": "module" }
