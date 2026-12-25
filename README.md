# Rewiring practice (built site)

This repository holds the built static files for the self-hypnosis rewiring practice app. The source lives in `self-hypnosis-behavioral-rewiring`.

## About the Empty and Water the Branch

The header on every page includes a link to [About the Empty](about.html). That page has a short description of this app and of The Empty Branch LLC.

This site has no build pipeline or environment variables. To show the **Water the Branch · Donate** button, set `data-donate-url` on the `donate-config` script in both `index.html` and `about.html` to the public donation page (for example `https://your-network-domain/donate`):

```html
<script id="donate-config" data-donate-url="https://your-network-domain/donate"></script>
```

Leave the attribute empty to hide the button. The About the Empty page then shows "Donations coming soon" instead. Only `http://` and `https://` addresses are used. Do not put Stripe keys in this repository.

## Buy access (Self-Hypnosis)

`buy.html` sells the paid Self-Hypnosis subscription for $19.99/month through a Stripe payment link (`buy.stripe.com`). `thank-you.html` is the page Stripe returns to after payment. The header on every page links to `buy.html`.

The subscription is educational self-help only and is not diagnosis or treatment. Cancellations are handled in Stripe's customer portal, so no server code is needed here.

When this site is rebuilt from `self-hypnosis-behavioral-rewiring`, set `VITE_DONATE_URL` in that repo at build time instead.

## Checking the pages

With Google Chrome or Chromium installed (or `CHROME_PATH` set) and `playwright-core` available:

```bash
npm install
npm test
```

The test copies the site, sets a donation URL, and checks that the button appears on the home page and on About the Empty.
