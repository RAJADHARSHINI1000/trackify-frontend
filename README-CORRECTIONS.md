# Trackify frontend corrections

## Changes included
- Settings tabs now switch between Profile, Notifications, Security and Appearance panels.
- Notification preferences are saved in browser localStorage.
- Appearance supports Light, Dark and System themes, plus Comfortable/Compact density. Choices are saved in browser localStorage.
- Security page clearly indicates that password changes need a backend authentication endpoint; this frontend-only demo does not pretend to change passwords.
- Login email field starts empty in the React component and disables browser autocomplete to reduce unwanted saved-email autofill.
- Existing account demo credentials remain `admin@trackify.com / admin123` and `employee@trackify.com / emp123`.

## Run locally
1. Extract this folder.
2. Open a terminal inside `trackify-frontend`.
3. Run `npm install`.
4. Run `npm run dev`.

Note: if Chrome still inserts `admin@beycan.com`, that value is likely saved in the browser's autofill/password manager, not in the React source. Remove that saved suggestion in Chrome's password/autofill settings.

## Validation
The edited JSX files passed a JSX syntax parse. A production build could not be completed in this environment because the uploaded `node_modules` folder is missing Rollup's platform-specific optional dependency. Run `npm install` locally before `npm run build`.
