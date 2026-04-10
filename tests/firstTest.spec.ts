import { test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:4200/");
  await page.getByText("Forms").click();
  await page.getByText("Form Layouts").click();
});
test.describe("test scenario 1", () => {
  //   test.beforeAll(() => {});

  test("the first test", async ({ page }) => {
    await page.getByText("Form Layouts").click();
  });

  test("navigate to datepickerpage", async ({ page }) => {
    await page.getByText("Datepicket").click();
  });

  //   test.afterAll(() => {});
});

test.describe("test locating child elements", () => {
 
  test("locating child elements", async ({ page }) => {
     //   await page.locator(".fc-dialog-container").getByRole('button', { name: 'Consent' }).click()
    await page.locator('nb-card nb-radio :text-is("Option 2")').click();
  });
});
