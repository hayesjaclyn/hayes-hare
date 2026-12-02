# Launching the early access site

The site is in **launch mode** by default. Only these pages are live:

| URL | What's on it |
|---|---|
| `/` | Hero and the early access card (email sign-up) |
| `/start` | Booking form ("Get early access") |
| `/terms` | Terms and conditions |

Any other address (such as `/about` or `/work`) redirects to the homepage. The navbar shows only the logo and "Get early access". The footer shows only the logo, Terms and conditions and the copyright. The rest of the site is still in the project and switches back on with one setting (step 5).

---

## 1. Create your Formspree form (about 5 minutes)

Formspree emails every sign-up and booking to you.

1. Go to **formspree.io** and sign up with the email address you want sign-ups sent to. The free plan covers 50 submissions a month.
2. Click **+ New form** and name it "Early access".
3. Copy the form's **ID**. It's the code after `/f/` in the endpoint. If the endpoint is `https://formspree.io/f/xyzabcde`, the ID is `xyzabcde`.

Both forms use this one Formspree form. You can tell them apart by the email subject:
- **Early access sign-up** means someone entered their email in the homepage card. They're taken to /start straight after, so you have their email even if they don't finish booking.
- **Early access booking: (business name)** means they completed the full form on /start.

## 2. Put the project on GitHub

1. Sign in at **github.com** and click **New repository**. Name it `hayes-hare` and set it to **Private**.
2. On the new repository's page, click **uploading an existing file**.
3. Unzip `hayes-hare-deploy.zip` on your computer and drag in **everything inside** the `hayes-hare` folder (`src`, `public`, `package.json` and the rest).
4. Click **Commit changes**.

> GitHub's upload page takes up to 100 files at a time, and the project has about 150. If it refuses, upload `public` first and commit, then upload the rest. **GitHub Desktop** (desktop.github.com) avoids the limit: add the folder as a repository and click **Publish**.

## 3. Deploy on Vercel

1. Go to **vercel.com** and sign up with your GitHub account.
2. Click **Add New… → Project** and import `hayes-hare`. Vercel detects Next.js on its own.
3. No environment variables are needed: the Formspree form ID (`xyewrwlw`) is set in `src/lib/formspree.js`.
4. Click **Deploy**. In a minute or two you'll get a link like `hayes-hare.vercel.app`.

> If you add or change an environment variable later, go to **Deployments**, open the menu on the latest deployment and choose **Redeploy**. The new value only takes effect after a redeploy.

## 4. Test it before you share it

1. Open the live link, enter your own email in the homepage card and click **Sign up**.
2. Fill in the /start form and submit it.
3. Check your inbox. The very first submission asks you to **confirm the form** in an email from Formspree. Click the confirm button, and every submission after that arrives normally.
4. Try `your-link/about`. It should bounce you back to the homepage.

If a form says "didn't go through", the message ends with a code that says why. To use a different Formspree form, change the ID in `src/lib/formspree.js`.

## 5. Later: switch on the full site

In Vercel, go to **Settings → Environment Variables** and add `NEXT_PUBLIC_LAUNCH_MODE` = `false`, then redeploy. Before you do, replace the placeholder content: the projects, the team and photos, the social links and the contact email (see CLAUDE.md).

## Your own domain

In Vercel, go to **Settings → Domains**, add your domain (for example `hayesandhare.com`) and follow the DNS records it shows you. Add these at the company where you bought the domain.

---

### For developers
- The launch switch is `LAUNCH_MODE` and `launchRoutes` in `src/components/layout/site-config.js`. Redirects are in `src/middleware.js`.
- Form sending is in `src/lib/formspree.js`. If `NEXT_PUBLIC_FORMSPREE_ID` is missing in production, the forms show an error rather than a false "thank you".
- Copy `.env.example` to `.env.local` for local work. Then run `npm install` and `npm run dev`.
