# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\features.feature.spec.js >> Test the browser actions >> Handle Radio buttons
- Location: .features-gen\features\features.feature.spec.js:32:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.check: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[id="noRadio"]')
    - locator resolved to <input disabled name="like" id="noRadio" type="radio" class="form-check-input disabled"/>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    47 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13] [cursor=pointer]: Elements
        - list [ref=e25]:
          - listitem [ref=e26] [cursor=pointer]:
            - link "Text Box" [ref=e27]:
              - /url: /text-box
          - listitem [ref=e30] [cursor=pointer]:
            - link "Check Box" [ref=e31]:
              - /url: /checkbox
          - listitem [ref=e34] [cursor=pointer]:
            - link "Radio Button" [ref=e35]:
              - /url: /radio-button
          - listitem [ref=e38] [cursor=pointer]:
            - link "Web Tables" [ref=e39]:
              - /url: /webtables
          - listitem [ref=e42] [cursor=pointer]:
            - link "Buttons" [ref=e43]:
              - /url: /buttons
          - listitem [ref=e46] [cursor=pointer]:
            - link "Links" [ref=e47]:
              - /url: /links
          - listitem [ref=e50] [cursor=pointer]:
            - link "Broken Links - Images" [ref=e51]:
              - /url: /broken
          - listitem [ref=e54] [cursor=pointer]:
            - link "Upload and Download" [ref=e55]:
              - /url: /upload-download
          - listitem [ref=e58] [cursor=pointer]:
            - link "Dynamic Properties" [ref=e59]:
              - /url: /dynamic-properties
      - generic [ref=e62]: Forms
      - generic [ref=e75]: Alerts, Frame & Windows
      - generic [ref=e87]: Widgets
      - generic [ref=e100]: Interactions
      - generic [ref=e112]: Book Store Application
    - generic [ref=e124]:
      - heading "Radio Button" [level=1] [ref=e125]
      - generic [ref=e126]:
        - generic [ref=e127]: Do you like the site?
        - generic [ref=e129]:
          - generic [ref=e130]:
            - radio "Yes" [ref=e131]
            - generic [ref=e132]: "Yes"
          - generic [ref=e133]:
            - radio "Impressive" [checked] [active] [ref=e134]
            - generic [ref=e135]: Impressive
          - generic [ref=e136]:
            - radio "No" [disabled]
            - generic [ref=e137]: "No"
        - paragraph [ref=e138]: You have selected Impressive
  - contentinfo [ref=e145]:
    - generic [ref=e146]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import {Page,Locator} from '@playwright/test';
  2  | export class RadioButton{
  3  |     page:Page;
  4  |     yesRadioButton:Locator;
  5  |     impressiveRadioButton:Locator;
  6  |     noRadioButton:Locator;
  7  |   
  8  |     constructor(page:Page){
  9  |     this.page=page;
  10 |     this.yesRadioButton=page.locator('[id="yesRadio"]');
  11 |     this.impressiveRadioButton=page.locator('[id="impressiveRadio"]');
  12 |     this.noRadioButton=page.locator('[id="noRadio"]');
  13 |    
  14 |     }
  15 |     async clickRadioButton(){
  16 |         await this.yesRadioButton.check();
  17 |         await this.page.waitForTimeout(2000);
  18 |         await this.impressiveRadioButton.check();
  19 |         await this.page.waitForTimeout(2000);
> 20 |         await this.noRadioButton.check();
     |                                  ^ Error: locator.check: Test timeout of 30000ms exceeded.
  21 |         await this.page.waitForTimeout(2000);
  22 |     }
  23 |    
  24 | }
  25 | 
```