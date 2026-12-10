# Shopify Theme (Sense 15.2.0 Base + Custom Sections)

Custom Shopify Online Store 2.0 theme built on Shopify's **Sense** (`15.2.0`) base with additional `sp-*`, `ss-*`, and `studio-*` sections and templates.

## Requirements

- [Node.js](https://nodejs.org/)
- [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) (`npm install -g @shopify/cli`)

## Local Development

1. Run the local development server against your Shopify store:
   ```bash
   shopify theme dev --store <your-store>.myshopify.com
   ```
2. Log in via the browser prompt and enter your storefront password if password protection is enabled.
3. Preview live changes at `http://127.0.0.1:9292`.

## Deploy to Shopify

Push changes to a theme on your Shopify store:
```bash
shopify theme push --store <your-store>.myshopify.com
```
