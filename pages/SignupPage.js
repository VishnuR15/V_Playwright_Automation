export class SignupPage
{
constructor(page)

{

    this.page = page

}


async goto()

{

    await  this.page.goto('https://www.demoblaze.com/')

}

async signup()

{

const signuplink = await this.page.locator('#signin2')
signuplink.click()

const username = await this.page.locator('#sign-username')
await username.fill('VishnuR')
const password = await this.page.locator('#sign-password')
await password.fill('secret123!')

const signupbtn= await this.page.locator('.btn.btn-primary').nth(1)
//const signupbtn = this.page.getByRole('button', { name: 'Sign up' })

await signupbtn.click()

}
}
