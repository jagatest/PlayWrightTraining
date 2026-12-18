import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {MynthraProductPage} from '../pages/mynthraproductpage';
import {MynthraDetailsPage} from '../pages/mynthradetailspage';

When('I click the product 1 and select size', async ({ page }) => {
    const mynthraProductPage = new MynthraProductPage(page);
    const page1=await mynthraProductPage.WebClick(0);
    const mynthraDetailsPage = new MynthraDetailsPage(page1);
    await mynthraDetailsPage.WebClick2();
}
)
When('select product 2 and select size', async ({ page }) => {
    const mynthraProductPage = new MynthraProductPage(page);
    const page1=await mynthraProductPage.WebClick(1);
    const mynthraDetailsPage = new MynthraDetailsPage(page1);
    await mynthraDetailsPage.WebClick2();
}
)
