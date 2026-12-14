# FACS BUILDINGS

Run `npm install` and `npm run dev`. Set the WhatsApp number in `src/utils/whatsapp.ts`.

## Admin demo login

There is no signup. To try the demo login at `/admin`, create `.env.local` with:

```env
VITE_ADMIN_USERNAME=admin
VITE_ADMIN_PASSWORD=replace-with-a-demo-password
```

Restart the dev server after changing the file. This is only a client-side demo gate: Vite embeds `VITE_*` values in browser code, so these credentials are visible and can be bypassed. Do not use this for production security or sensitive data; production authentication must be enforced by a backend.
