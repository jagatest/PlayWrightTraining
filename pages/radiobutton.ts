import {Page,Locator} from '@playwright/test';
export class RadioButton{
    page:Page;
    yesRadioButton:Locator;
    impressiveRadioButton:Locator;
    noRadioButton:Locator;
  
    constructor(page:Page){
    this.page=page;
    this.yesRadioButton=page.locator('[id="yesRadio"]');
    this.impressiveRadioButton=page.locator('[id="impressiveRadio"]');
    this.noRadioButton=page.locator('[id="noRadio"]');
   
    }
    async clickRadioButton(){
        await this.yesRadioButton.check();
        await this.page.waitForTimeout(2000);
        await this.impressiveRadioButton.check();
        await this.page.waitForTimeout(2000);
        await this.noRadioButton.check();
        await this.page.waitForTimeout(2000);
    }
   
}
