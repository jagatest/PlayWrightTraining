import {Page,Locator} from '@playwright/test';
export class Utils{ 
page:Page;

constructor(page:Page){
    this.page=page;
    
   
    }
   async launchURL(url:string){
    await this.page.goto(url);
    await this.page.waitForLoadState('load');

}
async goback(){
    await this.page.waitForTimeout(5000);
    await this.page.goBack();
}
async goForward(){
    await this.page.goForward();
}
async reload()
{
    await this.page.reload();
}
async close()
{
    await this.page.close();
}

}