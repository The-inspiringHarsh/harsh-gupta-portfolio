# Harsh Gupta Portfolio

React and Vite portfolio with a protected Supabase admin inbox and FormSubmit email delivery.

## Run Locally

```bash
npm install
npm run dev
```

The portfolio is available at the URL printed by Vite. The admin page is at `/admin`.

## Contact Messages

Each valid contact form submission uses two delivery paths:

1. FormSubmit emails the message to `the.harshgupta23@gmail.com`.
2. When Supabase is configured, the message is stored in `contact_submissions` and appears in the protected `/admin` inbox.

Email delivery remains available as a fallback if Supabase is temporarily unavailable.

### Activate FormSubmit

After the first Vercel deployment:

1. Submit one test message from the deployed portfolio.
2. Open the FormSubmit activation email sent to `the.harshgupta23@gmail.com`.
3. Click **Activate Form**.

## Set Up the Admin Inbox

1. Create a Supabase project.
2. Open its SQL Editor, paste the contents of `supabase/schema.sql`, and run it once.
3. In **Authentication → Users**, create one email/password user using `the.harshgupta23@gmail.com`.
4. Copy `.env.example` to `.env.local` and replace the placeholder values with the project URL and publishable/anon key:

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-publishable-or-anon-key
VITE_ADMIN_EMAIL=the.harshgupta23@gmail.com
```

5. Restart the local dev server and sign in at `/admin` with the Supabase user created in step 3.

The database uses Row Level Security. Anonymous visitors can only insert messages. Only an authenticated user whose email is `the.harshgupta23@gmail.com` can read, mark, or delete them. Never place a Supabase service-role or secret key in a `VITE_` variable.

## Deploy to Vercel

1. Push the repository to GitHub and import it into Vercel.
2. Select the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add the three variables from `.env.example` under **Project Settings → Environment Variables**.
5. Redeploy after saving the variables.

`vercel.json` includes the SPA rewrite required for direct access to `/admin`.

## Validation

```bash
npm run lint
npm run build
```
