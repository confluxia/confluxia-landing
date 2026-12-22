# Confluxia landing page

This React and Vite site explains how private TAO transfers work on Bittensor EVM Testnet and links to the [Confluxia app](https://app.confluxia.io).

## Run locally

Use Node.js 22.12+ and Yarn. The repository bundles Yarn 4.19.0.
From the repository root, run

```sh
yarn install --immutable
yarn dev
```

Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/) or the URL Vite prints if that port is busy.

## Edit and build

Edit page content in `src/App.jsx`, styles in `src/style.css`, and the particle illustration in `src/orbit.js`.

Run `yarn build` to generate the production site in `dist/`, then `yarn preview` to check it locally.

## Deploy

`docker build -t confluxia-landing .` builds the site into an nginx image. In the Confluxia stack the `landing` Compose service runs it and the main nginx serves it at https://confluxia.io.
