
import {Page,Locator} from '@playwright/test';
export class ScrollAction{ 
page:Page;
yourQuestionAnswered:Locator;
constructor(page:Page){
    this.page=page;
    this.yourQuestionAnswered=page.getByRole('heading', { name: 'Your questions answered' });
   

    }
   async scrollAct(){
    await this.yourQuestionAnswered.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(3000);
}
}


