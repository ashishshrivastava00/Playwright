class Loginpage {

constructor(page)
{
this.page=page;
this.Signinbtn = page.getByRole('button', { name: 'Login' });
this.username = page.getByPlaceholder("email@example.com");
this.password = page.getByPlaceholder('enter your passsword');
}
async goTo()
{
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
}
async validlogin(username,password)
{
    //const email = "asgugma@gmail.com";
    await this.username.fill(username);
    await this.password.fill(password);
    await this.Signinbtn.click();
    //await this.page.waitForLoadState('networkidle');
}
}
module.exports = {Loginpage};