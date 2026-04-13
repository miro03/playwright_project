import { Page, expect } from "@playwright/test";

export class DatepickerPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async selectCommonDatepickerDateFromToday(numberofDaysFromToday: number) {
    const calendarInputField = this.page.getByPlaceholder("Form Picker");
    await calendarInputField.click();
    const dateToAssert = await this.selectDateInTheCalendar(
      numberofDaysFromToday,
    );
    await expect(calendarInputField).toHaveValue(dateToAssert);
  }

  private async selectDateInTheCalendar(numberofDaysFromToday: number) {
    let date = new Date();

    date.setDate(date.getDate() + numberofDaysFromToday);
    const expectedDate = date.getDate().toString();
    const expectedMonthShort = date.toLocaleString("En-US", { month: "short" });
    const expectedMonthLong = date.toLocaleString("En-US", { month: "long" });
    const expectedYear = date.getFullYear();
    const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;

    let calendarMonthandYear = await this.page
      .locator("nb-calendar-view-mode")
      .textContent();
    const expectedMothYear = ` ${expectedMonthLong} ${expectedYear}`;
    while (!calendarMonthandYear?.includes(expectedMothYear)) {
      await this.page
        .locator('nb-calendar-pageable-navigation [data-name="chevron-right"]')
        .click();
      calendarMonthandYear = await this.page
        .locator("nb-calendar-view-mode")
        .textContent();
    }

    await this.page
      .locator(".day-cell.ng-star-inserted:not(.bounding-month)") //Exclude “outside month” days (BEST if class exists)
      .getByText(expectedDate, { exact: true })
      .click();

    return dateToAssert;
  }

  async selectDatepickerWithRangeFromToday(startingDayFromToday: number, endingDayFromToday: number) { 
    const calendarInputField = this.page.getByPlaceholder("Range Picker");
    await calendarInputField.click();
    const startDateToAssert = await this.selectDateInTheCalendar(
      startingDayFromToday,
    );
    const endDateToAssert = await this.selectDateInTheCalendar(
      endingDayFromToday,
    );
    const dateRangeToAssert = `${startDateToAssert} - ${endDateToAssert}`;
    await expect(calendarInputField).toHaveValue(dateRangeToAssert);
  }
}
