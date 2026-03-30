# Alkhwarizmi Multi-Domain Landing App

Single Angular SPA that serves seven landing pages and picks the correct one at runtime based on `window.location.hostname`.

## Domain Mapping

| Production Domain | Test Domain | Route | Angular Module | Source HTML |
|---|---|---|---|---|
| `alkhwarizmi.ai` | `alkhwarizmi.run` | `/main` | `MainModule` | `main.html` |
| `education.alkhwarizmi.ai` | `education.alkhwarizmi.run` | `/education` | `EducationModule` | `education.html` |
| `clinic.alkhwarizmi.ai` | `clinic.alkhwarizmi.run` | `/clinic` | `ClinicModule` | `clinic.html` |
| `automation.alkhwarizmi.ai` | `automation.alkhwarizmi.run` | `/automation` | `AutomationModule` | `automation.html` |
| `cx.alkhwarizmi.ai` | `cx.alkhwarizmi.run` | `/cx` | `CxModule` | `cx.html` |
| `voicebot.alkhwarizmi.ai` | `voicebot.alkhwarizmi.run` | `/voicebot` | `VoicebotModule` | `voicebot.html` |
| `kax.alkhwarizmi.ai` | `kax.alkhwarizmi.run` | `/kax` | `KaxModule` | `kax-lead.html` |

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm start
```

or:

```bash
ng serve
```

Default URL: `http://localhost:4200`

## Test Different Domains Locally

### 1) Add hosts entries

On Windows, edit:

`C:\Windows\System32\drivers\etc\hosts`

Add:

```text
127.0.0.1 alkhwarizmi.run
127.0.0.1 education.alkhwarizmi.run
127.0.0.1 clinic.alkhwarizmi.run
127.0.0.1 automation.alkhwarizmi.run
127.0.0.1 cx.alkhwarizmi.run
127.0.0.1 voicebot.alkhwarizmi.run
127.0.0.1 kax.alkhwarizmi.run
```

### 2) Run Angular on all interfaces

```bash
ng serve --host 0.0.0.0 --port 4200
```

### 3) Open pages by domain

- `http://alkhwarizmi.run:4200`
- `http://education.alkhwarizmi.run:4200`
- `http://clinic.alkhwarizmi.run:4200`
- `http://automation.alkhwarizmi.run:4200`
- `http://cx.alkhwarizmi.run:4200`
- `http://voicebot.alkhwarizmi.run:4200`
- `http://kax.alkhwarizmi.run:4200`

The browser URL remains the requested domain URL; app init uses internal route navigation with `skipLocationChange`.

## Build For Production

```bash
ng build
```

Output:

`dist/alkhwarizmi-web`

## Deployment Notes

- Deploy the same `dist/alkhwarizmi-web` output for all domains.
- Point all production domains/subdomains to the same deployed SPA.
- Configure server rewrite/fallback so unknown paths return `index.html`.
- Domain selection is runtime-based via `DomainService` (`window.location.hostname`).

## Implementation Notes

- Each landing page is migrated into its own lazy-loaded module/component under `src/app/modules/*`.
- Inline `<style>` blocks from source files were moved into each component `.scss`.
- Inline `<script>` blocks were moved into each component `.ts` and executed in `ngAfterViewInit`.
- Shared Google Fonts links are included in `src/index.html`.
- Unknown domains gracefully fall back to `main`.
