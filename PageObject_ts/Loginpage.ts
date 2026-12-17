import { Page,Locator } from 'playwright';
class Loginpage {
page: Page;
Signinbtn: Locator;
username: Locator;
password: Locator;

constructor(page: Page)
{
this.page=page;
this.Signinbtn = page.getByRole('button', { name: 'Login' });
this.username = page.getByPlaceholder("email@example.com");
this.password = page.getByPlaceholder('enter your passsword');
}
async goTo()
{
    // Step 1: Open the client login page.
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
}
async validlogin(username: string, password: string)
{
    // Step 2: Enter the username and password.
    await this.username.fill(username);
    await this.password.fill(password);

    // Step 3: Submit the login form.
    await this.Signinbtn.click();
}
}
export = {Loginpage};