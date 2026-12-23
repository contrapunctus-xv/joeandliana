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

## Domain

DNS for joeandliana.com is hosted at GoDaddy:

| Type  | Name                                | Value                                                        |
|-------|-------------------------------------|--------------------------------------------------------------|
| CNAME | `_0c55206a39cf5197f5f9961aa83fc17e` | `_1a1aa1a0681cb934557725bbf8a0a5d9.wzccmgtwzk.acm-validations.aws.` (certificate validation; keep it) |
| CNAME | `www`                               | `deh12nkz2v81x.cloudfront.net`                               |

The bare domain uses GoDaddy domain forwarding (301, permanent) to
`https://www.joeandliana.com`.
