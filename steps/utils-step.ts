import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import { Utils } from '../pages/utils';

Given('When i launch the url {string}', async ({ page },url:string) => {
  const utils = new Utils(page);
  await utils.launchURL(url);
});

Then('I go back', async ({ page }) => {
    const utils = new Utils(page);
    await utils.goback();
});

Then('I come forward', async ({ page }) => {
    const utils = new Utils(page);
    await utils.goForward();
});
Then('I reload the page', async ({ page }) => {
    const utils = new Utils(page);
    await utils.reload();
});
Then('I close the page', async ({ page }) => {
    const utils = new Utils(page);
    await utils.close();
});