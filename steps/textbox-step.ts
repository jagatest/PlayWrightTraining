import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {TextBox} from '../pages/textbox';

When('When I fill the forms', async ({ page }) => {
    const textbox = new TextBox(page);
    await textbox.fillForm('John Doe','john.doe@example.com','123 Main St','456 Oak Ave');
    
})
Then('I Clear Permanent address TextBox', async ({ page }) => {
    const textbox = new TextBox(page);
    await textbox.clearForm();
})
Then('Copy paste Current address into Permanent Address', async ({ page }) => {
    const textbox = new TextBox(page);
    await textbox.copyPasteForm();
    await textbox.readTextContent();
})