import {Page,Locator,expect} from '@playwright/test';
export class MynthraDetailsPage{ 
page:Page;
selectSize:Locator;
constructor(page:Page){
    this.page=page;
    this.selectSize=page.getByRole('button', { name: 'M' });

   
    }
   async WebClick2(){

    await this.selectSize.click();
}
}
