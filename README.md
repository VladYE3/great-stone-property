This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## News feed

The home page and `/news` fetch the latest news from `https://industrialpark.by/`
on the server, with an eight-second timeout. If the source is unreachable or its
news markup cannot be parsed, they use the saved `public/news.json` snapshot.
This snapshot is not a live update: its dates remain unchanged until the source
is available again or the snapshot is replaced.

Snapshot cards use bundled park photos instead of requesting images from the
unavailable source. Live news images also fall back to a bundled park photo if
loading fails. If that photo fails too, the card displays an unavailable message.
Source, snapshot and image failures are logged with a `[news]` prefix.

If updates stop, check that the server can access `https://industrialpark.by/`
over HTTPS. Next.js also needs this access to optimize remote news images;
an upstream timeout results in a `504` response from `/_next/image`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
