# AgroVision AI authentication plan

## What I found
- AgroVision already has a distinctive green agronomy palette, dark-mode tokens, Inter and JetBrains Mono typography, and a shared responsive navigation shell.
- The current login route is only an empty placeholder; all eight farming pages, including the dashboard at `/`, are currently public.
- The project already connects to Lovable Cloud and registers its Supabase session-token middleware.

## What I will build
1. Replace the placeholder with a real Login page and add a separate Sign Up page. Login will collect email and password. Sign Up will collect name, email, password, confirm password, and phone (the farmer details you previously chose). Both forms will validate inputs, include password visibility controls, loading states, and clear feedback.
2. Use Supabase Auth for accounts and sessions. Keep the existing email-confirmation setting: when confirmation is required, show a check-your-email success state and do not treat signup as a signed-in session. Never store passwords in app storage.
3. Save farmer name and phone in a private, per-user profile record with row-level access rules. Keep account identity in Auth, separate from editable farmer details.
4. Protect all existing farming pages with an authenticated route group while preserving their current public URLs and dashboard content. Unauthenticated visitors will be sent to `/login`; successful sign-in returns to `/`. Add a sign-out control and make sure sign-out clears protected cached data.
5. Keep the existing AgroVision visual system and language preference. Public auth pages will use a focused version of the same branding without changing the dashboard layout.

## Files and backend areas I expect to change
- `src/routes/__root.tsx` — mount shared auth/session state.
- `src/components/AppShell.tsx` — show the compact public auth frame on auth pages and add sign-out on protected pages.
- `src/lib/auth-context.tsx` — new shared session state and sign-out handling.
- `src/components/auth/AuthForm.tsx` — new shared branded form UI and client-side validation.
- `src/routes/login.tsx` and new `src/routes/signup.tsx` — separate public auth pages and their page-specific metadata.
- The eight existing route modules (`index`, `crop-health`, `drones`, `farm-map`, `irrigation`, `learning`, `marketplace`, and `yield`) will move under `src/routes/_authenticated/` with their displayed content and URLs preserved; a protected layout will be added there.
- Lovable Cloud database — a `profiles` table for farmer name and phone, with owner-only access rules; generated database types will be refreshed.
- `AGENTS.md` and `roadmap.md` — record the final route/auth convention and mark this request complete.

I will also resolve only any existing compile issue that prevents the preview from running, then verify the sign-up, login, protected-route, and logout flows before finishing.
