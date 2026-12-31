# Gmail + EmailJS Configuration — Vigilexa Intelligence

The contact form sends enquiries to the company's Gmail address via **EmailJS** (no backend, no passwords in code).

## 1. Create an EmailJS account
1. Go to https://www.emailjs.com and sign up (free tier is enough to start).
2. Open the **Dashboard**.

## 2. Connect Gmail (Email Service)
1. Dashboard → **Email Services** → **Add New Service** → choose **Gmail**.
2. Click **Connect Account** and sign in with the company's Gmail address.
3. Allow the requested permissions (EmailJS only sends mail on your behalf).
4. Name it e.g. `vigilexa-gmail` and copy the **Service ID** → `VITE_EMAILJS_SERVICE_ID`.

> No Gmail password ever goes into the website. Google OAuth tokens stay inside EmailJS.

## 3. Create the enquiry template
1. Dashboard → **Email Templates** → **Create New Template**.
2. **To email:** set the company's Gmail address (or `{{to_email}}`).
3. **Subject:** `New Confidential Enquiry — {{service}} ({{from_name}})`
4. **Body** (paste & adapt):

```
New enquiry from vigilexaintelligence.in
----------------------------------------
Name: {{from_name}}
Email: {{reply_to}}
Mobile: {{mobile}}
Service: {{service}}
Preferred contact: {{contact_method}}
Submitted: {{submitted_at}}

Message:
{{message}}
----------------------------------------
Reply directly to {{reply_to}}.
```

5. In **Settings** of the template set **Reply-To** = `{{reply_to}}` so "Reply" reaches the client.
6. Save and copy the **Template ID** → `VITE_EMAILJS_TEMPLATE_ID`.

## 4. Get the Public Key
1. Dashboard → **Account** → **General** → copy **Public Key** → `VITE_EMAILJS_PUBLIC_KEY`.

## 5. Configure the project
```bash
cp .env.example .env
# edit .env with your three values
npm run dev
```

## 6. Add keys on Vercel / Netlify
- **Vercel:** Project → Settings → Environment Variables → add the 3 `VITE_…` vars → Redeploy.
- **Netlify:** Site Settings → Environment Variables → add the 3 vars → Trigger deploy.

## 7. Test
1. Open `/contact`, fill the form, submit.
2. You should see a success toast and receive the email in Gmail within seconds.
3. Check spam once, then mark as "Not spam" so future enquiries land in Inbox.

## Troubleshooting
| Symptom | Fix |
|---|---|
| "Enquiry service is not configured" toast | `.env` missing or dev server not restarted after adding vars |
| 400/401 from EmailJS | Wrong Service/Template/Public key, or Gmail connection expired → reconnect in EmailJS |
| Emails in spam | Add a Gmail filter + mark "Not spam"; keep template text professional |
| Rate-limit toast | Form blocks re-submits for 60s (spam protection) — intentional |

## Security notes
- Public Key is safe to ship in frontend code (EmailJS design); restrict the template's allowed origin in EmailJS → Security if needed.
- Never collect ID documents/passwords via this form — the UI already warns visitors.
- Honeypot field + 60s rate limit + validation are built into `src/components/ContactForm.tsx`.
