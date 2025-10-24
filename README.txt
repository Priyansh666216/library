This is a static HTML/CSS/JS approximation of the `libraryms-app-web` React frontend.

- Open index.html in a browser.
- Edit API_URL in script.js to point to your backend if needed.
- The app uses localStorage as a fallback when the backend is unavailable.
- To connect to your real backend, ensure the endpoints:
  GET /api/books
  GET /api/books/:id
  POST /api/books
  PUT /api/books/:id
  DELETE /api/books/:id
are implemented and return JSON.
