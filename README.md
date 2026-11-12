# Rewiring practice (built site)

This repository holds the built static files for the self-hypnosis rewiring practice app. The source lives in `self-hypnosis-behavioral-rewiring`.

## Water the Branch (optional)

This site has no build pipeline or environment variables. To show a footer link to the shared Empty Branch donation page, edit `index.html` and set `data-donate-url` on the `donate-config` script tag to that page's public address (for example `https://your-network-domain/donate`):

```html
<script id="donate-config" data-donate-url="https://your-network-domain/donate"></script>
```

Leave the attribute empty and the link stays hidden. Only `http://` and `https://` addresses are used. Do not put Stripe keys in this repository.

When this site is rebuilt from `self-hypnosis-behavioral-rewiring`, set `VITE_DONATE_URL` in that repo at build time instead.
