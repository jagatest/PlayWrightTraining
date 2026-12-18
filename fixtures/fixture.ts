import {expect} from '@playwright/test';
import {test as base,createBdd} from 'playwright-bdd';
import {Buttons} from '../pages/buttons';
type MyFixture = {
  buttons: Buttons;
};
export const test=base.extend<MyFixture>({
    buttons: async ({page},use)=>{
        const buttons=new Buttons(page);
        await use(buttons);
    
    }
});
export const {Given,When,Then}=createBdd(test);