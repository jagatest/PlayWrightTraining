import {createBdd} from 'playwright-bdd';
const {Given,When,Then} = createBdd();
import {MouseOver} from '../pages/mouseover';
When('I perform the mouseover', async ({page})=>
{
  const mouseOv=new MouseOver(page);
  await mouseOv.mouseOverMethod();
})