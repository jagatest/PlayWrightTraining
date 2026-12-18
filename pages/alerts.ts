import {Page,Locator} from '@playwright/test';
export class Alerts{ 
page:Page;
clickAlert:Locator;
clickAlertFiveMinutes:Locator;
clickAlertSelectOk:Locator;
clickAlertPromptBox:Locator;
constructor(page:Page){
  this.page=page;
  this.clickAlert=page.locator('[id="alertButton"]');
  this.clickAlertFiveMinutes=page.locator('[id="timerAlertButton"]');
  this.clickAlertSelectOk=page.locator('[id="confirmButton"]');
  this.clickAlertPromptBox=page.locator('[id="promtButton"]');
    
    }
async clickAlertButton() {
    this.page.once('dialog', async dialog => {
    await dialog.accept();
    })
    await this.clickAlert.click();
    await this.page.waitForTimeout(2000);
}
async clickAlertCancel() {
    this.page.once('dialog', async dialog => {
        await dialog.dismiss();
    })
    await this.clickAlertSelectOk.click();
    await this.page.waitForTimeout(2000);
}
async clickAlertPromptBox1() {
    this.page.once('dialog', async dialog => {
        await dialog.accept('Jagadesh');

})
await this.clickAlertPromptBox.click();
}
async clickAlertsOn()
{
    this.page.on('dialog', async dialog=> {
        await dialog.accept();
    })
    await this.clickAlert.click();
    await this.clickAlertFiveMinutes.click();
    await this.clickAlertSelectOk.click();

}
}
