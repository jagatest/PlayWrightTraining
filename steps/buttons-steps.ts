// import { createBdd } from 'playwright-bdd';
// const { Given, When, Then} = createBdd();
//import { Buttons } from '../pages/buttons';
import { Given, When, Then } from '../fixtures/fixture';
import { readDataFromFile } from '../utils/datareader';
import {getTestData} from '../utils/xl_csvreader';
import {config} from '../config/environment';
import { Utils } from '../pages/utils';

//When('I perform the click actions', async ({ page }) => {
When('I perform the click actions', async ({ buttons }) => {
    //const buttons = new Buttons(page);
    await buttons.WebClick();
})


    When('I read data from JSON', async ({page})=>{
    const testData=readDataFromFile('features/test_data/Parameter.json');
    for (const data of testData){
        console.log(`Username: ${data.username}, Password: ${data.password}`);
    }
    
}

    )
    When('I read data from xl\\/csv', async ({page})=>{
    const testData=getTestData();
    for (const data of testData){
        console.log(`Username: ${data.username}, Password: ${data.password}`);
    }
    
}
    )
 When('When i launch the url', async ({page})=>{
   const utils=new Utils(page);
   await utils.launchURL(config.baseURL);
   console.log(config.username);
   console.log(config.password);
   
    }
    )
