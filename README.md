# ryanroberts.dev

My personal site: blog, projects and CV. Live at [ryanroberts.dev](https://www.ryanroberts.dev).

Built with SvelteKit, Tailwind and Markdown. Needs [Bun](https://bun.com) 1.5 or later.

```sh
bun install
bun dev              # start the site locally
bun thought:new      # write a new blog post
bun verify           # check types, code and formatting
bun fmt              # fix formatting
bun run build        # production build
```

Blog posts are Markdown files in `src/content/thoughts`. Pushing to `main` deploys to Vercel.
