import {Page,Locator} from '@playwright/test';
export class UploadAndDownLoads{ 
page:Page;
downLoad:Locator;
chooseFile:Locator;
constructor(page:Page){
    this.page=page;
    this.downLoad=page.getByRole('button', { name: 'Download' });
    this.chooseFile=page.getByRole('button',{name:'Choose File'});
    
   
    }
   async uploadFile(filePath:string){
   await this.chooseFile.setInputFiles(filePath);
   }
   async downLoadFile(){
    const downloadPromise= this.page.waitForEvent('download');
await this.downLoad.click();
const download=await downloadPromise;
let fileName=download.suggestedFilename();
await download.saveAs(`downloads/${fileName}`);
   }
}
