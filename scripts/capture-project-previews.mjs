// Captures the light/dark preview images for the home page's project cards
// into src/public/projects/<id>-{light,dark}.webp.
//
// Each project is driven into the view that best shows what it does (not just
// its landing page). Usage:
//
//   PLAYWRIGHT=/path/to/node_modules/playwright/index.mjs \
//     node scripts/capture-project-previews.mjs [id ...]
//
// PLAYWRIGHT defaults to the bare "playwright" specifier (i.e. a local install).
// Iris is behind Cloudflare Access, so it is captured from a local dev server:
// set IRIS_URL (default http://localhost:5188) to wherever it's running.

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');

const OUT_DIR = fileURLToPath(new URL('../src/public/projects/', import.meta.url));
const VIEWPORT = { width: 1440, height: 900 };
const OUT_WIDTH = 1200; // ~2x the rendered card width
const QUALITY = 0.82;

const projects = {
    // A user-steered map: the "Sports" topic dragged to a new spot, the move arrow,
    // and the constraint it now satisfies. umap.timothylin.me is password-protected,
    // so this runs against a local server without PASSWORD (UMAP_URL, default port 8766):
    //   env -u PASSWORD PORT=8766 SESSIONS_DIR=/tmp/umap-sessions .venv/bin/python app/server.py
    umap: {
        url: process.env.UMAP_URL ?? 'http://127.0.0.1:8766/',
        async setup(page) {
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(2500);
            await page.mouse.click(1005, 601); // the "Sports" topic label
            await page.getByText(/Sports \(\d+\)/).first().waitFor();
            await page.getByRole('button', { name: /Move/ }).click();
            await page.mouse.click(1000, 230); // destination
            // Capture during the settle phase: the move has landed but its arrow is still drawn
            // (it disappears once settling finishes, ~15 s later).
            await page.getByText(/Settling/).first().waitFor({ timeout: 180_000 });
            await page.mouse.move(0, 0);
            await page.waitForTimeout(1500);
        },
    },
    // Reader in translation mode: annotated source text, entity chips, aligned draft.
    tong: {
        url: 'https://tong.timothylin.me/document/2',
        // Vuetify picks its theme once at startup, so reload to switch schemes.
        reloadForScheme: true,
        async setup(page) {
            await page.waitForLoadState('networkidle');
            await page.locator('.v-btn-toggle button').nth(1).click();
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(1500);
        },
    },
    // Solver paused mid-game on a hex board, with the mine-odds overlay on.
    minesweeper: {
        url: 'https://minesweeper.timothylin.me/',
        async setup(page) {
            await page.getByRole('button', { name: 'Hex' }).click();
            await page.getByRole('button', { name: 'Expert' }).click();
            await page.getByRole('button', { name: 'Start autoplay' }).click();
            await page.waitForTimeout(2500);
            await page.getByRole('button', { name: 'Stop autoplay' }).click();
            await page.getByLabel('Show mine odds').check();
            await page.waitForTimeout(800);
        },
    },
    // Home: subscribed blogs + podcasts, unread items, persistent player.
    iris: {
        url: process.env.IRIS_URL ?? 'http://localhost:5188/',
        async setup(page) {
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(1500);
        },
    },
    // One jq call flattening nested JSON into a new handle, shown as the agent sees it.
    sandcast: {
        url: 'https://sandcast.timothylin.me/',
        async setup(page) {
            await page.getByText(/^ready/).waitFor({ timeout: 60_000 });
            await page.getByRole('button', { name: 'jq: flatten penguins' }).click();
            await page.getByRole('button', { name: 'Run', exact: true }).click();
            await page.getByText(/^ok: r\d+:/).waitFor();
            await page.waitForTimeout(500);
        },
    },
};

// Downscale + encode to WebP in the browser (avoids an image-library dependency).
async function toWebp(browser, png) {
    const page = await browser.newPage();
    const dataUrl = await page.evaluate(async ({ b64, width, quality }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.round(img.height * width / img.width);
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/webp', quality);
    }, { b64: png.toString('base64'), width: OUT_WIDTH, quality: QUALITY });
    await page.close();
    return Buffer.from(dataUrl.split(',')[1], 'base64');
}

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(projects);
await mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch();

for (const id of ids) {
    const project = projects[id];
    if (!project) throw new Error(`unknown project: ${id}`);

    const open = async (colorScheme) => {
        // Fresh context per load so no theme preference persisted in storage leaks across.
        const context = await browser.newContext({ viewport: VIEWPORT, colorScheme, deviceScaleFactor: 2 });
        const page = await context.newPage();
        await page.goto(project.url, { waitUntil: 'domcontentloaded' });
        await project.setup(page);
        return { context, page };
    };

    let { context, page } = await open('dark');
    for (const scheme of ['dark', 'light']) {
        if (scheme !== 'dark') {
            if (project.reloadForScheme) {
                await context.close();
                ({ context, page } = await open(scheme));
            } else {
                // Same page, same state (e.g. the same Minesweeper game) in the other scheme.
                await page.emulateMedia({ colorScheme: scheme });
            }
            await page.waitForTimeout(500);
        }
        const webp = await toWebp(browser, await page.screenshot());
        const file = `${OUT_DIR}${id}-${scheme}.webp`;
        await writeFile(file, webp);
        console.log(`${file} (${Math.round(webp.length / 1024)} KB)`);
    }
    await context.close();
}

await browser.close();
