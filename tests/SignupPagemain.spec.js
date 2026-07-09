import {SignupPage} from '../pages/SignupPage'
import {test,expect} from '@playwright/test'

test('Signing up with valid creds' , async({page})=>

{

const SignupPagetest = new SignupPage(page)

await SignupPagetest.goto()

page.once('dialog', async dialog => {
    expect(dialog.message()).toBe('Sign up successful.');
    await dialog.accept();
  });

await SignupPagetest.signup()

await expect(page).toHaveURL('https://www.demoblaze.com/')

await page.pause()
})


