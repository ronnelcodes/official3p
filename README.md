# Phoenix Pride Project

Static HTML, CSS and JavaScript on Cloudflare Pages. No build step. `main` is the live site.

- `index.html`: all content
- `script.js`: quick exit, menu, role picker, interest form
- `functions/api/interest.js`: receives the form. Never commit secret values.
- Hotline numbers were checked December 26, 2026. Recheck them at least twice a year at acf.gov/otip and thetrevorproject.org/get-help.
- Photos: `PHOTO-CREDITS.md`

## Thank-you message and automatic reply
After someone sends the form they see a thank-you with what happens next. The site also emails them a short automatic reply
from this brand's public address, using the same Cloudflare Email Sending settings as the notification email. Sending to customers
needs the Workers Paid plan and this domain set up under Email Sending. Until then the form still works and the reply is skipped.
The Cloudflare logs show "auto_reply sent" or the reason it failed. Set the variable AUTO_REPLY to off to stop it.
