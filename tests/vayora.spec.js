const { test, expect } = require("@playwright/test");

const mockPuter = `
(() => {
  const image = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><linearGradient id="g"><stop stop-color="#8c65df"/><stop offset="1" stop-color="#4ac6df"/></linearGradient></defs><rect width="640" height="400" fill="#080d20"/><circle cx="320" cy="200" r="140" fill="url(#g)" opacity=".8"/><path d="M220 110L300 300H350L440 110H385L325 245L270 110Z" fill="white"/></svg>');
  const audio = () => document.createElement("audio");
  window.puter = {
    auth: {
      isSignedIn: async () => false,
      signIn: async () => ({ user: { username: "Test Explorer" } }),
      getUser: async () => ({ username: "Test Explorer", email: "test@example.invalid" }),
      signOut: async () => {}
    },
    ai: {
      chat: async () => ({
        async *[Symbol.asyncIterator]() {
          yield { type: "text", text: "VAYORA test yanıtı." };
        }
      }),
      txt2img: async () => {
        const img = new Image();
        img.src = image;
        return img;
      },
      txt2vid: async () => ({ src: "https://example.invalid/vayora-test.mp4" }),
      img2txt: async () => "Örnek görsel açıklaması.",
      txt2speech: async () => audio(),
      speech2txt: async () => ({ text: "Örnek ses dökümü." })
    },
    fs: {
      getReadURL: async () => image,
      delete: async () => {}
    }
  };
})();
`;

test.beforeEach(async ({ page }) => {
  await page.route("https://js.puter.com/v2/**", route => route.abort());
  await page.addInitScript(mockPuter);
  page.on("dialog", dialog => dialog.accept());
});

test("welcome, navigation, knowledge, games and tools", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("/");
  await expect(page.locator("#welcome")).toBeVisible();
  await expect(page.locator(".hero-orb")).toBeVisible();
  await expect(page.locator(".welcome-auth-card")).toBeVisible();
  await page.screenshot({ path: "test-results/vayora-welcome-desktop.png", fullPage: true });
  await page.locator("#guestButton").click();
  await expect(page.locator("#page-home")).toBeVisible();
  await page.waitForTimeout(550);
  await page.screenshot({ path: "test-results/vayora-dashboard-desktop.png", fullPage: true });

  await page.locator('.side-link[data-page="encyclopedia"]').click();
  await expect(page.locator("#articleGrid .article-card")).toHaveCount(12);
  await page.locator('[data-read="dark-matter"]').click();
  await expect(page.locator(".article-sources a")).toHaveCount(1);
  await page.locator("#saveArticle").click();

  await page.locator('.side-link[data-page="games"]').click();
  await page.locator("#startGame").click();
  await page.locator('[data-option="0"]').click();
  await expect(page.locator("#gameFeedback")).toContainText("Doğru cevap");

  await page.locator('.side-link[data-page="tools"]').click();
  await page.locator("#unitValue").fill("125");
  await page.locator("#unitFrom").selectOption("cm");
  await page.locator("#unitTo").selectOption("m");
  await expect(page.locator("#unitResult")).toContainText("1,25");

  expect(pageErrors).toEqual([]);
});

test("AI studio generation, library and chat use working controls", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("/");
  await page.locator("#guestButton").click();
  await page.locator('.side-link[data-page="studio"]').click();
  await page.waitForTimeout(350);
  await page.screenshot({ path: "test-results/vayora-studio-desktop.png", fullPage: true });
  await page.locator("#creativePrompt").fill("A luminous glass city above a quiet ocean");
  await page.locator("#generateButton").click();
  await expect(page.locator("#resultCanvas img")).toBeVisible();
  await expect(page.locator("#resultState")).toContainText("HAZIR");
  await page.locator("#saveResult").click();
  await page.locator('.side-link[data-page="library"]').click();
  await expect(page.locator(".library-item")).toHaveCount(1);

  await page.locator('.side-link[data-page="ai"]').click();
  await page.locator("#chatInput").fill("Bana uzay hakkında ilginç bir bilgi ver.");
  await page.locator("#chatForm button[type=submit]").click();
  await expect(page.locator(".chat-message.assistant")).toContainText("VAYORA test yanıtı.");
  await expect(page.locator(".chat-history-item")).toHaveCount(1);
  expect(pageErrors).toEqual([]);
});

test("mobile layout has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("#guestButton").click();
  await expect(page.locator(".mobile-nav")).toBeVisible();
  await page.locator("#menuToggle").click();
  await expect(page.locator("#sidebar")).toHaveClass(/open/);
  await page.locator("#closeMenu").click();
  await expect(page.locator("#sidebar")).not.toHaveClass(/open/);
  await page.waitForTimeout(550);
  await page.screenshot({ path: "test-results/vayora-dashboard-mobile.png", fullPage: true });
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
  await page.locator('.mobile-nav [data-page="studio"]').click();
  await expect(page.locator("#page-studio")).toBeVisible();
  const studioWidths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(studioWidths.document).toBeLessThanOrEqual(studioWidths.viewport + 1);
});
test("video, OCR, speech and all game modes respond", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("/");
  await page.locator("#guestButton").click();

  await page.locator('.side-link[data-page="studio"]').click();
  await page.locator('[data-studio="video"]').click();
  await page.locator("#creativePrompt").fill("A slow cinematic camera move across a glowing futuristic garden");
  await page.locator("#referenceFile").setInputFiles({
    name: "reference.png",
    mimeType: "image/png",
    buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/ZV8AAAAASUVORK5CYII=", "base64")
  });
  await page.locator("#generateButton").click();
  await expect(page.locator("#resultCanvas video")).toBeVisible();

  await page.locator('.side-link[data-page="tools"]').click();
  await page.locator("#visionFile").setInputFiles({
    name: "text.png",
    mimeType: "image/png",
    buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/ZV8AAAAASUVORK5CYII=", "base64")
  });
  await page.locator("#visionAnalyze").click();
  await expect(page.locator("#visionResult")).toContainText("Örnek görsel açıklaması.");
  await page.locator("#speechText").fill("VAYORA ile yeni fikirler keşfet.");
  await page.locator("#speechGenerate").click();
  await expect(page.locator("#speechResult audio")).toBeVisible();
  await page.locator("#audioFile").setInputFiles({
    name: "sample.wav",
    mimeType: "audio/wav",
    buffer: Buffer.from("UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=", "base64")
  });
  await page.locator("#audioTranscribe").click();
  await expect(page.locator("#transcriptResult")).toContainText("Örnek ses dökümü.");

  await page.locator('.side-link[data-page="games"]').click();
  await page.locator('[data-game="memory"]').click();
  await page.locator("#startGame").click();
  await page.locator(".memory-card").nth(0).click();
  await page.locator(".memory-card").nth(1).click();
  await expect(page.locator("#memoryMoves")).toContainText("Hamle: 1");

  await page.locator('[data-game="logic"]').click();
  await page.locator("#startGame").click();
  await page.locator('[data-logic="2"]').click();
  await expect(page.locator("#logicFeedback")).toContainText("Doğru!");
  await expect(pageErrors).toEqual([]);
});

test("provider sign-in, privacy, terms and PWA manifest", async ({ page, request }) => {
  await page.goto("/");
  await page.locator("#welcomeProviderLogin").click();
  await expect(page.locator("#authDialog")).toBeVisible();
  await page.locator("#providerLogin").click();
  await expect(page.locator("#page-home")).toBeVisible();
  await expect(page.locator("#sideStatus")).toContainText("Hesap bağlı");

  const manifestResponse = await request.get("/manifest.webmanifest");
  expect(manifestResponse.ok()).toBeTruthy();
  const manifest = await manifestResponse.json();
  expect(manifest.name).toContain("VAYORA");

  await page.goto("/privacy.html");
  await expect(page.locator(".legal-card h1")).toContainText("Gizlilik");
  await page.goto("/terms.html");
  await expect(page.locator(".legal-card h1")).toContainText("Kullanım");
});
