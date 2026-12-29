import { test } from "../fixtures/test.fixture";
import registerData from "../test-data/registerData.json";

test("Login with the registered account", async ({ loginPage, registerPage }) => {
  const email =
    `arvind${Date.now()}${Math.random().toString(36).slice(2)}@gmail.com`;

  await registerPage.navigateTo();
  await registerPage.navigateToLogin();
  await registerPage.startRegistration(registerData.name, email);
  await registerPage.completeRegistration(registerData);
  await registerPage.verifyAccountCreated();

  await loginPage.navigateTo();
  await loginPage.logoutFromAccount();
  await loginPage.navigateToLogin();
  await loginPage.verifyLoggedOut();
  await loginPage.loginToAccount(email, registerData.password);

  await loginPage.verifyLoggedInAs(registerData.name);
  //Hello arvind89  hello
});
