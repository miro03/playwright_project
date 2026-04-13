import { Page } from "@playwright/test";

export class FormLayoutPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async submitUsingTheGridFormWithCredentialsandSelectOptions(email: string, password: string, optionText:string) {
    const usingTheGridForm = this.page.locator("nb-card", {
      hasText: "Using the Grid",
    });
    await usingTheGridForm.getByRole("textbox", { name: "email" }).fill(email);
    await usingTheGridForm.getByRole("textbox", { name: "Password" }).fill(password);
    await usingTheGridForm.getByRole("radio", { name: optionText }).check({ force: true });
    await usingTheGridForm.getByRole("button", { name: "Sign in" }).click();

  }
    /**
     * Submits the inline form with the provided credentials and checkbox state
     * @param name 
     * @param email 
     * @param rememberMe 
     */
  async submitInlineformWithCredentialsandCheckbox(name: string, email: string, rememberMe: boolean) {
    const inlineForm = this.page.locator("nb-card", {
      hasText: "Inline form",
    });
    await inlineForm.getByRole("textbox", { name: "Jane Doe" }).fill(name);
    await inlineForm.getByRole("textbox", { name: "Email" }).fill(email);
    if (rememberMe) {
      await inlineForm.getByRole("checkbox", { name: "Remember me" }).check({ force: true });
    }
    await inlineForm.getByRole("button", { name: "Submit" }).click();
  }
}
