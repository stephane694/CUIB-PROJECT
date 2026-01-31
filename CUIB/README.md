CUiB — Sign In / Sign Up Demo

Quick start

1. Open `index.html` in your browser (double-click or use Live Server extension in VS Code).
2. Use the "Sign Up" form to create a new account.
3. After signing up you'll be redirected to a simple Home page (`home.html`). Log out to test sign-in.

Notes

- This demo stores users in `localStorage` and hashes passwords with SHA-256 in the browser. It's only suitable for learning and prototyping — do not use this approach in production.
- To reset demo data, open DevTools -> Application -> Local Storage -> `cuiB_users` and remove it, or run `localStorage.clear()` in the console.

Files

- `index.html` — main page with forms
- `css/styles.css` — styles
- `js/app.js` — client-side logic

If you want, I can now:

1) Add field validation & nicer UI animations ✅
2) Add a small Node/Express backend to store users on the server securely (with bcrypt) ⚠️
3) Add email verification mock or password reset flow 💡

Tell me which next step you want.