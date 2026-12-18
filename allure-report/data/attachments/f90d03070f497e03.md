# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\features.feature.spec.js >> Test the browser actions >> Handle Multiple Pages
- Location: .features-gen\features\features.feature.spec.js:60:3

# Error details

```
Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/men-tshirts
Call log:
  - navigating to "https://www.myntra.com/men-tshirts", waiting until "load"

```

# Test source

```ts
  1  | import {Page,Locator} from '@playwright/test';
  2  | export class Utils{ 
  3  | page:Page;
  4  | 
  5  | constructor(page:Page){
  6  |     this.page=page;
  7  |     
  8  |    
  9  |     }
  10 |    async launchURL(url:string){
> 11 |     await this.page.goto(url);
     |                     ^ Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/men-tshirts
  12 |     await this.page.waitForLoadState('load');
  13 | 
  14 | }
  15 | async goback(){
  16 |     await this.page.waitForTimeout(5000);
  17 |     await this.page.goBack();
  18 | }
  19 | async goForward(){
  20 |     await this.page.goForward();
  21 | }
  22 | async reload()
  23 | {
  24 |     await this.page.reload();
  25 | }
  26 | async close()
  27 | {
  28 |     await this.page.close();
  29 | }
  30 | 
  31 | }
```