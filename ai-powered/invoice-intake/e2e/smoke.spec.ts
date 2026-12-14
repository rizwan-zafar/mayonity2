import { test, expect } from "@playwright/test";

test("upload approve export", async ({ page }) => {
  await page.goto("/intake");
  await expect(page).toHaveURL(/\/intake/);

  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles("ai-powered/invoice-intake/sample-invoices/sample-1-fake-widgets.pdf");
  await expect(page).toHaveURL(/\/intake\/review\//, { timeout: 60_000 });

  await page.click("text=Approve");
  await page.goto("/intake/approved");
  await page.click("text=Export CSV");
  const download = await page.waitForEvent("download", { timeout: 30_000 }).catch(() => null);
  expect(download).toBeTruthy();
});