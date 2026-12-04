# WedPlan Client

Next.js 16 (App Router) + Tailwind CSS 4 client for the WedPlan platform.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in the required values
npm run dev
```

The app runs at <http://localhost:3000>.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Biome checks |
| `npm run format` | Format files with Biome |
| `npm run clean` | Delete the `.next` build cache |
| `npm run fix:windows` | Add a Windows Defender exclusion for `.next` (run as Administrator) |

## Fonts

Montserrat and Courgette are self-hosted from `src/app/fonts/` via
`next/font/local`. There is no build-time request to Google Fonts, so builds
work offline and behind a proxy.

## Windows: `EPERM: operation not permitted, rename ... .next ...`

This happens when Windows Defender's real-time protection locks a file while
`next dev` is renaming it into place. Run the following once from an
**elevated** PowerShell, then restart the dev server:

```powershell
npm run fix:windows
```

Avoid running `npm run dev` and `npm run build` at the same time — they both
write to `.next` and will corrupt each other's output.
