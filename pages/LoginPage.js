
import {expect} from '@playwright/test'
export class LoginPage
{

constructor(page)

{
this.page = page;
this.username =  page.locator('#loginusername')
this.password =  page.locator('#loginpassword')
//this.loginbtn = page.locator('.btn.btn-primary').nth(3)
this.loginlink = page.locator('#login2')
this.loginbtn =  page.getByRole('button', {name:'Log in'})
this.dialogPromise = null
}

async prepareForDialog() {
    this.dialogPromise = this.page.waitForEvent('dialog');
  }

async goto()

{

 await this.page.goto('https://www.demoblaze.com/')

}

async navigatetoLogin()
{

        await this.loginlink.click()
}


async validLogin(usernamevalue,passwordvalue)

{

await this.username.fill(usernamevalue)
await this.password.fill(passwordvalue)
await this.loginbtn.click()
//await this.page.waitForTimeout(500);


}

async invalidLogin(usernamevalue,passwordvalue)

{

await this.username.fill(usernamevalue)
await this.password.fill(passwordvalue)
await this.loginbtn.click()
//await this.page.waitForTimeout(2000);

}


async loginSuccessAssertion()
{
await expect(this.page.locator('#logout2')).toHaveText('Log out')
//await expect(this.page.locator('#nameofuser')).toHaveText('Welcome') 
}

async loginFailureinvalidusernameAssertion()

{
console.log('entering loginfailure assertion')

if (!this.dialogPromise) {
      throw new Error("You must call prepareForDialog() before invalidLogin()!");
    }
        const dialog = await this.dialogPromise
        expect(dialog.message()).toContain('User does not exist.');
        await dialog.accept(); 
        this.dialogPromise = null
        
}




async loginFailureinvalidpasswordAssertion()

{
if(!this.dialogPromise)

{
throw new Error("You must call prepareForDialog() before invalidLogin()!")
}

const dialog = await this.dialogPromise
expect(dialog.message()).toContain('Wrong password.')
this.dialogPromise = null


}


}

