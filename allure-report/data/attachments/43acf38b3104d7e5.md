# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\features.feature.spec.js >> Test the browser actions >> Click action
- Location: .features-gen\features\features.feature.spec.js:14:3

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  getByRole('button', { name: 'Click Me', exact: true })
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "soft not toBeVisible" getByRole('button', { name: 'Click Me', exact: true }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Click Me', exact: true })
    12 × locator resolved to <button id="rNZEB" type="button" class="btn btn-primary">Click Me</button>
       - unexpected value "visible"

```

```yaml
- button "Click Me"
```

# Test source

```ts
  1  | import {Page,Locator,expect} from '@playwright/test';
  2  | export class Buttons{ 
  3  | page:Page;
  4  | doubleClickMe:Locator;
  5  | rightClickMe:Locator;
  6  | clickMe:Locator;
  7  | constructor(page:Page){
  8  |     this.page=page;
  9  |     this.doubleClickMe=page.locator('[id="doubleClickBtn"]');
  10 |     this.rightClickMe=page.locator('[id="rightClickBtn"]');
  11 |     this.clickMe=page.getByRole('button', { name: 'Click Me', exact: true });
  12 |     
  13 |    
  14 |     }
  15 |    async WebClick(){
> 16 |     await expect.soft(this.clickMe).not.toBeVisible();
     |                                         ^ Error: expect(locator).not.toBeVisible() failed
  17 |     await expect(this.clickMe).toBeEnabled();
  18 |     await this.clickMe.waitFor({state:'visible'});
  19 |     await this.page.waitForLoadState('load');
  20 |     await this.page.waitForTimeout(2000);
  21 |     await this.page.waitForURL('**/buttons');
  22 |     await this.clickMe.click();
  23 |     await this.doubleClickMe.dblclick();
  24 |     await this.rightClickMe.click({button:'right'});
  25 |     await this.rightClickMe.screenshot({path :'screenshots/button/rightclick.png'});
  26 |     await this.page.screenshot({path :'screenshots/button/buttons.png',fullPage:true});
  27 |     
  28 | }
  29 | }
```