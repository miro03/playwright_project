import { test, expect } from "@playwright/test";
import { PageManager } from "../page-objects/pageManager";

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:4200/");
});

test('navigate to "Forms" pages', async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().formLayoutsPage();
  await pm.navigateTo().datepickerPage
  await pm.navigateTo().toastrPage();
  await pm.navigateTo().tooltipPage();
  await pm.navigateTo().smartTablePage();

});
test('parameterized methods', async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().formLayoutsPage();
  await pm.onformLayoutsPage().submitUsingTheGridFormWithCredentialsandSelectOptions("Ram", "test@test.com", "Option 2"); 
});

test('parameterized methods with checkbox', async ({ page }) => {
  const pm = new PageManager(page);
  await pm.navigateTo().formLayoutsPage();
  await pm.onformLayoutsPage().submitInlineformWithCredentialsandCheckbox("Ramair", "testing@test.com", true);
  await pm.navigateTo().datepickerPage()
  await pm.onDatepickerPage().selectCommonDatepickerDateFromToday(10);
  await pm.onDatepickerPage().selectDatepickerWithRangeFromToday(5, 15);
});


