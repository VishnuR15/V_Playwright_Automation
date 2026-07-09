import {expect} from '@playwright/test'
export class LogoutPage
{

constructor(page)
{

this.page = page;
this.logoutlink = page.locator('#logout2')
this.loginlink = page.locator('#login2')


}

async logout()

{

await this.logoutlink.click()

}

async logoutSuccessAssertion()

{

 await expect(this.loginlink).toBeVisible()
 await expect(this.logoutlink).toBeHidden()

}

}