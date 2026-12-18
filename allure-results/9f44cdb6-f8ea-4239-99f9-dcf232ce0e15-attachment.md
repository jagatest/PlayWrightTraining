# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\features.feature.spec.js >> Test the browser actions >> Upload and Download
- Location: .features-gen\features\features.feature.spec.js:26:3

# Error details

```
Error: page.goto: SSL_ERROR_UNKNOWN
Call log:
  - navigating to "https://demoqa.com/upload-download", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - alert [ref=e2]:
    - generic [ref=e3]:
      - img "Warning" [ref=e5]
      - generic [ref=e8]:
        - strong [ref=e9]: Your connection may not be private
        - generic [ref=e10]:
          - generic [ref=e11]: An app or service may see your encrypted traffic from this site.
          - link "Learn more" [ref=e14] [cursor=pointer]:
            - /url: https://support.mozilla.org/1/firefox/159.0/WINNT/en-US/sslkeylogfile-warning
  - generic [ref=e16]:
    - 'heading "Warning: Potential Security Risk Ahead" [level=1] [ref=e18]'
    - paragraph [ref=e19]: Nightly detected a potential security threat and did not continue to demoqa.com. If you visit this site, attackers could try to steal information like your passwords, emails, or credit card details.
    - paragraph
    - paragraph [ref=e20]:
      - link "Learn more…" [ref=e21] [cursor=pointer]:
        - /url: https://support.mozilla.org/1/firefox/159.0/WINNT/en-US/connection-not-secure
    - generic [ref=e22]:
      - button "Go Back (Recommended)" [active] [ref=e23]
      - button "Advanced…" [ref=e24]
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
     |                     ^ Error: page.goto: SSL_ERROR_UNKNOWN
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