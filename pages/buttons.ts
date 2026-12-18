import {Page,Locator,expect} from '@playwright/test';
export class Buttons{ 
page:Page;
doubleClickMe:Locator;
rightClickMe:Locator;
clickMe:Locator;
constructor(page:Page){
    this.page=page;
    this.doubleClickMe=page.locator('[id="doubleClickBtn"]');
    this.rightClickMe=page.locator('[id="rightClickBtn"]');
    this.clickMe=page.getByRole('button', { name: 'Click Me', exact: true });
    
   
    }
   async WebClick(){
    await expect.soft(this.clickMe).not.toBeVisible();
    await expect(this.clickMe).toBeEnabled();
    await this.clickMe.waitFor({state:'visible'});
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(2000);
    await this.page.waitForURL('**/buttons');
    await this.clickMe.click();
    await this.doubleClickMe.dblclick();
    await this.rightClickMe.click({button:'right'});
    await this.rightClickMe.screenshot({path :'screenshots/button/rightclick.png'});
    await this.page.screenshot({path :'screenshots/button/buttons.png',fullPage:true});
    //CICD Pipeline test
    
}
}