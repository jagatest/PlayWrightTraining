import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {Alerts} from '../pages/alerts';

When('I click the Alerts Click me button', async ({ page }) => {
    const alerts = new Alerts(page);
    await alerts.clickAlertButton();
    await alerts.clickAlertCancel();
    await alerts.clickAlertPromptBox1();
    await alerts.clickAlertsOn();
   
})