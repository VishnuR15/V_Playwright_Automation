import {test,expect} from '@playwright/test'
import {LogoutPage} from '../pages/LogoutPage'
import {LoginPage} from '../pages/LoginPage'
const credentials = require('../Utils/Credentials.json')



test('Logout from Demoblaze site' , async({page})=>
{

const homepage = new LoginPage(page)
const logoutpage = new LogoutPage(page)
await homepage.goto()
await homepage.navigatetoLogin()
console.log('USERNAME IS ' + credentials.ValidCredentials.username)
console.log('PASSWORD IS ' + credentials.ValidCredentials.password)
await homepage.validLogin(credentials.ValidCredentials.username , credentials.ValidCredentials.password)
await logoutpage.logout()
await logoutpage.logoutSuccessAssertion()


}



)