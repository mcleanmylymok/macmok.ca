# TinaCMS

TinaCMS is configured for local editing of the site's MDX content. Start Astro
and Tina together with:

```sh
npm run dev
```

Open [http://localhost:4321/admin/index.html](http://localhost:4321/admin/index.html)
to edit content. The configured collections live under `src/content/`:
authors, categories, mediums, tidbits, articles, and projects. Create an author,
category, or medium first when a new entry references one. All tidbits are
stored in `src/content/tidbits/` and use a required medium reference. Uploaded
media is stored in `public/images/`.

The HTML, CSS, and Audio medium entries drive the existing tidbit listing
routes.

`npm run build` generates the static Astro site in `build/`. For a Tina Cloud
deployment, set the credentials below and run `npm run build:tina` to generate
the admin before building the site. The integration keeps this site's existing
static deployment model; inline visual editing is not enabled.

Local editing does not require Tina Cloud credentials. To connect the editor to
Tina Cloud for GitHub-backed editing, create a Tina Cloud project and provide
`TINA_CLIENT_ID` and `TINA_TOKEN` to the environment running the app/build.
`TINA_BRANCH` can override the default `main` branch. Keep these values in
environment secrets, not in source control.
