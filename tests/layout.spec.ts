import { expect, test } from "@playwright/test";

const screens = [
  { name: "iPhone", width: 390, height: 664, board: 354 },
  { name: "small iPhone", width: 320, height: 568, board: 284 },
  { name: "iPhone on its side", width: 844, height: 340, board: 260 },
  { name: "short laptop window", width: 1366, height: 680, board: 600 },
  { name: "desktop", width: 1440, height: 900, board: 600 },
];

for (const { name, width, height, board } of screens) {
  test(`the whole board fits on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const canvas = page.locator("canvas");
    await expect(canvas).toBeInViewport({ ratio: 1 });
    await expect(page.getByText("Made by")).toBeInViewport({ ratio: 1 });
    const box = (await canvas.boundingBox())!;
    expect(box.width).toBeCloseTo(board, 0);
    expect(box.height).toBeCloseTo(board, 0);
  });
}
