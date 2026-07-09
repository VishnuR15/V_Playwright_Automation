import {expect} from '@playwright/test'
export class Addtocart
{

constructor(page)

{

this.page = page;
this.product =  page.getByRole('link', {name: 'Samsung galaxy s6'})
this.addtocartbtn = page.getByRole('link', {name: 'Add to cart'})
this.cartlink = page.getByRole('link' ,{name:'Cart' , exact: true })

}


async selectProduct()

{
await this.product.waitFor({state: 'visible'})
    await this.product.click()

}

async addtoCartClick()

{
await this.addtocartbtn.waitFor({state: 'visible'})
this.page.once('dialog', async dialog=>
{

   await expect(dialog.message()).toBe('Product added')
   await dialog.accept()

})
await this.addtocartbtn.click()

}


async gotoCart()
{

await this.cartlink.click()

}

async websiteHomePageAssertion()

{

    await expect(this.page).toHaveUrl('https://www.demoblaze.com/index.html')

}

async productDetailSuccessAssertion()

{

   await expect(this.page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=1') 

}

async isProductInCart(productname)
{

await expect(this.page.locator('td', {hasText:(productname)})).toBeVisible()

}

}