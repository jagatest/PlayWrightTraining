# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\features.feature.spec.js >> Test the browser actions >> Handle Multiple Pages
- Location: .features-gen\features\features.feature.spec.js:60:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'M' })
    - locator resolved to <button class="size-buttons-size-button size-buttons-size-button-default size-buttons-big-size">…</button>

```

# Test source

```ts
  1  | import {Page,Locator,expect} from '@playwright/test';
  2  | export class MynthraDetailsPage{ 
  3  | page:Page;
  4  | selectSize:Locator;
  5  | constructor(page:Page){
  6  |     this.page=page;
  7  |     this.selectSize=page.getByRole('button', { name: 'M' });
  8  | 
  9  |    
  10 |     }
  11 |    async WebClick2(){
  12 | 
> 13 |     await this.selectSize.click();
     |                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  14 | }
  15 | }
  16 | 
```