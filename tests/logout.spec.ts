import { test } from "../fixtures/test.fixture";
import registerData from "../test-data/registerData.json";

test(
  "Logout from the registered account @smoke",
  async ({ loginPage, registerPage }) => {
    const email =
      `arvind${Date.now()}${Math.random().toString(36).slice(2)}@gmail.com`;

    await registerPage.navigateTo();
    await registerPage.navigateToLogin();
    await registerPage.startRegistration(registerData.name, email);
    await registerPage.completeRegistration(registerData);
    await registerPage.verifyAccountCreated();

    await loginPage.navigateTo();
    await loginPage.verifyLoggedInAs(registerData.name);

    await loginPage.logoutFromAccount();
    await loginPage.verifyLoggedOut();
    //arvind89
  }
);