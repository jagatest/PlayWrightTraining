
import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {ScrollAction} from '../pages/scrollaction';

When('I perform the scroll actions', async ({ page }) => {
    const scrollAC = new ScrollAction(page);
    await scrollAC.scrollAct();
})


