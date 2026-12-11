# Saathi React frontend

This project recreates the previous Saathi static frontend in React while keeping its original CSS, text, page layouts, responsive styling, and frontend-only form interactions.

## Pages
- `/` — Home
- `/about` — About
- `/contact` — Contact
- `/login` — Log in
- `/signup` — Sign up

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract the project ZIP.
2. Open the `saathi-react` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build
```bash
npm run build
```

## Important notes
- React Router handles page navigation; the pages are now React components rather than separate `.html` files.
- The original `style.css` and `auth.css` are retained. The latest two-column login/signup form layout is included, with a single-column layout on smaller screens.
- Contact, login, and signup forms currently validate in the browser only. They do not create accounts, send messages, authenticate users, or connect to Django yet.
- No backend or database integration is included in this frontend conversion.
