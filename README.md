# joeandliana

Requires Node 26 (see `.nvmrc`).

```sh
npm install
npm start          # dev server with hot reload on http://localhost:8080
npm run bundle     # static build in build/ (index.html, main.css, main.bundle.js)
npm run deploy     # build and upload to AWS Amplify Hosting (needs AWS credentials)
```

## Hosting

The site is static and hosted on AWS Amplify Hosting (app `joeandliana`,
branch `main`, region us-east-1) using manual zip deployments. A rewrite rule
on the app sends paths without a file extension (e.g. `/faq`) to `/index.html`
so client-side routing works.
