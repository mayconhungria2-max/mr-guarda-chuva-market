# Pixel Perfect Replay

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://pixel-perfect-replay-78085.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8d7d4e7e-3df4-4f37-8757-fdfd3a70e11b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Publicar na Cloudflare Workers

- Build: `npm run build` (gera `dist/client` com arquivos estáticos e `dist/server` com o Worker + `wrangler.json`).
- Deploy manual: `npx wrangler login` e depois `npm run deploy`.
- Via GitHub (Cloudflare → Workers & Pages → Create → Import a repository):
  - Build command: `npm run build`
  - Deploy command: `npx wrangler deploy --config dist/server/wrangler.json`
- Variável de ambiente (somente para a página "Recomendar" com IA): `LOVABLE_API_KEY` como *Secret* do Worker.
- Todas as fotos e o vídeo ficam em `public/images/` e são servidos pelo próprio Worker.
