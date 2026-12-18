import {Page,Locator} from '@playwright/test';
export class TextBox{ 
page:Page;
fullName:Locator;
eMail:Locator;
currentAddress:Locator;
permanentAddress:Locator;
constructor(page:Page){
    this.page=page;
    this.fullName=page.getByRole('textbox', { name: 'Full Name' });
    this.eMail=page.getByRole('textbox', { name: 'name@example.com' });
    this.currentAddress=page.getByRole('textbox', { name: 'Current Address' });
    this.permanentAddress=page.locator('[id="permanentAddress"]');
    //enter,clear, copy paste and 

   
    }
    
    async fillForm(fullName:string,eMail:string,currentAddress:string,permanentAddress:string){
        await this.fullName.fill(fullName);
        await this.eMail.fill(eMail);
        await this.page.waitForTimeout(2000);
        await this.currentAddress.fill(currentAddress);
        await this.page.waitForTimeout(2000);
        await this.permanentAddress.fill(permanentAddress);
        await this.page.waitForTimeout(2000);
        
    }
   async clearForm(){
    await this.permanentAddress.clear();
    await this.page.waitForTimeout(2000);

   }
   async copyPasteForm(){
    await this.currentAddress.press('Control+A');
    await this.page.waitForTimeout(2000);
    await this.currentAddress.press('Control+C');
    await this.page.waitForTimeout(2000);
    await this.permanentAddress.press('Control+V');
    await this.page.waitForTimeout(2000);
   }
   async readTextContent(){
    let textContent=await this.currentAddress.inputValue();
    console.log(textContent);
}
}