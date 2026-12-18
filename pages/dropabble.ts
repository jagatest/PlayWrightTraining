import {Page,Locator} from '@playwright/test';
export class Dropabble{
    page:Page;
    simpleDropMe:Locator;
    simpleDropHere:Locator;
    acceptDropMeAcceptable:Locator;
    acceptDropMeNonAcceptable:Locator;
    accptDropMeDrophere:Locator;
    preventDropMe:Locator;
    preventDropMeOuterDroppable:Locator;
    preventDropMeInnerDroppable:Locator
    revertDroppableWillRevert:Locator;
    revertDraggableNotRevert:Locator
    revertDroppableDropHere:Locator;
   
    constructor(page:Page){
    this.page=page;
    this.simpleDropMe=page.locator('[id="draggable"]');
    this.simpleDropHere=page.locator('[id="simpleDropContainer"] [id="droppable"]');
    this.acceptDropMeAcceptable=page.getByText('Acceptable', { exact: true });
    this.acceptDropMeNonAcceptable=page.getByText('Not Acceptable');
    this.accptDropMeDrophere=page.getByRole('tabpanel', { name: 'Accept' }).locator('div').filter({ hasText: /^Drop here$/ });
    this.preventDropMe=page.getByRole('tabpanel', { name: 'Prevent Propogation' }).getByText('Drag Me');
    this.preventDropMeOuterDroppable=page.locator('#notGreedyDropBox').getByText('Outer droppable');
    this.preventDropMeInnerDroppable=page.locator('#notGreedyInnerDropBox');
    this.revertDroppableWillRevert=page.locator('[id="revertable"]');
    this.revertDraggableNotRevert=page.locator('[id="notRevertable"]');
    this.revertDroppableDropHere=page.getByRole('tabpanel', { name: 'Revert Draggable' }).locator('#droppable');
    
    }
    async simpleDroppable(){
        await this.simpleDropMe.dragTo(this.simpleDropHere);
        await this.page.waitForTimeout(2000);
    }
    async acceptDroppable(){
        
    }
    async preventPropogation(){
        
    }
    async revertDraggable(){
       
    }
}
