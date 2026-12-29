# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logout.spec.ts >> Logout from the registered account @smoke
- Location: tests\logout.spec.ts:5:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.fill: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import { BasePage } from "./BasePage";
  3  | 
  4  | export class LoginPage extends BasePage {
  5  |   private readonly emailInput: Locator;
  6  |   private readonly passwordInput: Locator;
  7  |   private readonly loginButton: Locator;
  8  |   private readonly logoutLink: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     super(page);
  12 | 
  13 |     this.emailInput = page.locator('[data-qa="login-email"]');
  14 |     this.passwordInput = page.locator('[data-qa="login-password"]');
  15 |     this.loginButton = page.locator('[data-qa="login-button"]');
  16 |     this.logoutLink = page.locator('a[href="/logout"]');
  17 |   }
  18 | 
  19 |   async loginToAccount(
  20 |     email: string,
  21 |     password: string
  22 |   ): Promise<void> {
> 23 |     await this.emailInput.fill(email);
     |                           ^ Error: locator.fill: Target page, context or browser has been closed
  24 |     await this.passwordInput.fill(password);
  25 |     await this.loginButton.click();
  26 |   }
  27 | 
  28 |   async verifyLoggedInAs(name: string): Promise<void> {
  29 |     await expect(
  30 |       this.page.getByText(`Logged in as ${name}`)
  31 |     ).toBeVisible();
  32 |   }
  33 | 
  34 |   async logoutFromAccount(): Promise<void> {
  35 |     await this.logoutLink.click();
  36 |   }
  37 | 
  38 |   async verifyLoggedOut(): Promise<void> {
  39 |     await expect(this.loginLink).toBeVisible();
  40 |   }
  41 | }
```