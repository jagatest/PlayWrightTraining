import {Page,Locator,expect} from '@playwright/test';
export class MynthraProductPage{ 
page:Page;
pepeJeanClick:Locator;
constructor(page:Page){
    this.page=page;
    this.pepeJeanClick=page.locator('[class="product-product"]');

   
    }
   async WebClick(position:number){
const page1promise=this.page.waitForEvent('popup');
    await this.pepeJeanClick.nth(position).click();
    const page1=await page1promise;
    return page1;
    
}
}
