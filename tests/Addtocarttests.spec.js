import {Addtocart} from '../pages/Addtocart'
import { LoginPage } from '../pages/LoginPage'
import {test} from '@playwright/test'
const logincredentials = require('../Utils/Credentials.json')



test(' Add to Cart Functionality Test', async({page})=>
{

    const cartpage= new Addtocart(page)
    const homepage = new LoginPage(page)
    const productname = 'Samsung galaxy s6'  //Samsung galaxy s6

    await homepage.goto()
    await cartpage.selectProduct()
    await cartpage.addtoCartClick()
    await cartpage.gotoCart()
    await cartpage.isProductInCart(productname)  // need to correct.sometimes its failing. coz before even productinfo is loading, assertion is getting executed.




  //  await addtoCartSuccessAssertion()

})



