import {LoginPage} from '../pages/LoginPage'
import {test,expect} from '@playwright/test'
const logincreds = require('../Utils/Credentials.json')

let loginpge;

test.beforeEach(async ({ page }) => {
    loginpge = new LoginPage(page);
    await loginpge.goto();
    await loginpge.navigatetoLogin();
   
})


test(`Login using  Valid credentials` , async({page})=>
{

await loginpge.validLogin(logincreds.ValidCredentials.username,logincreds.ValidCredentials.password)


})

test(`Login using  InValid Username and password` , async({page})=>
{

await loginpge.prepareForDialog()
await loginpge.invalidLogin(logincreds.InvalidCredentials1.username,logincreds.InvalidCredentials1.password)
await loginpge.loginFailureinvalidpasswordAssertion()

}
)


test(`Login using  InValid Username and Valid password` , async({page})=>
{
await loginpge.prepareForDialog()
await loginpge.invalidLogin(logincreds.InvalidCredentials2.username,logincreds.InvalidCredentials2.password)
await loginpge.loginFailureinvalidusernameAssertion()

}
)

test('Login using valid username and invalid password' , async({page})=>
{


await loginpge.prepareForDialog()
await loginpge.invalidLogin(logincreds.InvalidCredentials3.username,logincreds.InvalidCredentials3.password)
await loginpge.loginFailureinvalidpasswordAssertion()

}
)





