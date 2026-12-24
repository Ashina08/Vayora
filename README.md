# VAYORA — Beyond Curiosity

VAYORA is a responsive discovery and creative platform combining an AI studio, learning atlas, interactive games and everyday tools.

## Product areas

- **AI Studio:** text-to-image, image-to-image and text/image-to-video generation, prompt refinement, result download, sharing and personal library.
- **VAYORA AI:** streaming AI chat with up to 12 locally saved conversations.
- **Knowledge Atlas:** searchable articles with references to NASA, NOAA, NIST, USGS, UNESCO, the United Nations, Open University, IBM and other primary or institutional sources.
- **Game Lab:** knowledge quiz, memory matching and logic sequences.
- **Toolbox:** unit and percentage calculators, text statistics, focus timer, OCR, text-to-speech and speech transcription.
- **Personal space:** profile preferences, local bookmarks and a media library.
- **Progressive Web App:** installable shell, offline fallback and branded 404 page.

## Technology

- Static HTML, CSS and JavaScript.
- GitHub Pages hosting and deployment.
- Puter.js for identity, AI models and user cloud file storage.
- IndexedDB and localStorage for device-local preferences, saved chat history, bookmarks and library metadata.
- Unsplash-hosted editorial photography and Google Fonts.
- Playwright browser tests run in GitHub Actions.

## AI provider and cost transparency

VAYORA does not embed private model API keys in the browser. AI requests are sent through Puter.js to the selected model provider. The provider's user-pays/credit rules apply to each account. Model, resolution and video duration affect usage. The UI asks for confirmation before generation and AI helper operations, and links to model information.

Account identity and provider-side files are managed by Puter. The app's saved chat history, preferences and library metadata are stored locally in the current browser. See [Privacy and data use](./privacy.html) and [Terms](./terms.html).

## Local development

Serve the repository root over HTTP (the service worker and browser storage require an HTTP origin):

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173`.

## Browser QA

```bash
npm install
npx playwright install --with-deps chromium
npm run test:e2e
```

The browser suite mocks the AI provider so tests do not consume AI credits. It checks desktop navigation, the Knowledge Atlas, games, tools, AI chat, studio output, library persistence and mobile overflow. GitHub Actions uploads screenshots and the HTML report.

## Deployment

The `main` branch is deployed through GitHub Pages. The browser QA workflow runs separately on pushes and pull requests.

## Before a broad public launch

Review the privacy and terms pages against the actual operating entity and applicable law; add the site owner's appropriate contact details; verify the third-party provider terms and model costs; test real sign-in and AI calls with an authorized provider account; and review the site on current iOS, Android and desktop browsers. The public UI cannot make a third-party provider's uptime, billing or model output guarantees.
