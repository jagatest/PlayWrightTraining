import {Page,Locator} from '@playwright/test';
export class MouseOver{ 
page:Page;
clickMeMouseOver:Locator;
linkButtonMouseOver:Locator;
constructor(page:Page){
    this.page=page;
    this.clickMeMouseOver=page.getByText('Click me');
    this.linkButtonMouseOver=page.getByText('Link Button');
   
    }
   async mouseOverMethod()
   {
    await this.page.pause();
    await this.clickMeMouseOver.hover();
    await this.linkButtonMouseOver.hover();
}
}