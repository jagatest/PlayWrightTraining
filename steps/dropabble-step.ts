import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {Dropabble} from '../pages/dropabble';

When('dropping the Simple Droppable', async ({ page }) => {
    const dropabble = new Dropabble(page);
   
})
When('when dropping the Accept and Not Acceptable Droppable', async ({ page }) => {
    const dropabble = new Dropabble(page);
   
})
When('when dropping the Prevent Propagation', async ({ page }) => {
    const dropabble = new Dropabble(page);
    
})
When('when dropping the Revert Droppable', async ({ page }) => {
    const dropabble = new Dropabble(page);
    await dropabble.simpleDroppable();
})