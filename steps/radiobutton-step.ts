
import { createBdd } from 'playwright-bdd';
const { Given, When, Then} = createBdd();
import {RadioButton} from '../pages/radiobutton';

When('When I click the radio button', async ({ page }) => {
    const radioButton = new RadioButton(page);
    await radioButton.clickRadioButton();
})


