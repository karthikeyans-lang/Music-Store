# Second Spin

A responsive prototype storefront for pre-loved instruments and home trials in Adyar and Besant Nagar.

## Run locally

Requires Node.js 22+ for the tests and Python 3 for the static server.

- Start the site: `python3 -m http.server 3000 --bind 0.0.0.0`
- Run catalogue tests: `npm test`
- Check browser JavaScript syntax: `node --check app.js`

The storefront uses local sample inventory. Trial requests are saved in this browser only; there is no real account system, live map routing, staff notification, or payment processing. The route panel is illustrative and the exact store address has not been configured.
