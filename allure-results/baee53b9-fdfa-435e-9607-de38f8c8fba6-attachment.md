# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\api_testing.feature.spec.js >> Api Testing >> Post call
- Location: .features-gen\features\api_testing.feature.spec.js:16:3

# Error details

```
Error: Payload "createdata" not found in JSON file
```

# Test source

```ts
  1  | import {createBdd} from 'playwright-bdd';
  2  | import {test} from '../fixtures/fixture';
  3  | import {ApiPage} from '../pages/api_page';
  4  | import fs from 'fs';
  5  | import path from 'path';
  6  | const {Given, When, Then} = createBdd(test);
  7  | let apiPage: ApiPage;
  8  | let apiURL: string;
  9  | const payLoad=JSON.parse(fs.readFileSync(path.join(__dirname, '../features/test_data/apiTest.json'), 'utf8'));
  10 | function getPayload(payloadName: string) {
  11 |     const payload = payLoad[payloadName];
  12 | 
  13 |     if (!payload) {
> 14 |         throw new Error(`Payload "${payloadName}" not found in JSON file`);
     |               ^ Error: Payload "createdata" not found in JSON file
  15 |     }
  16 |     return payload;
  17 | }
  18 |     
  19 | Given(
  20 |     'I have the API endpoint {string}',
  21 |     async ({ request }, url: string) => {
  22 | 
  23 |         apiURL = url;
  24 | 
  25 |         apiPage = new ApiPage(request);
  26 |     }
  27 | );
  28 | When(
  29 |     'I send a get request {}',
  30 |     async ({}, id: number) => {
  31 | 
  32 |         await apiPage.getApiResponse(apiURL, id);
  33 |     }
  34 | );
  35 | When(
  36 |     'I send a delete request {}',
  37 |     async ({}, id: number) => {
  38 | 
  39 |         await apiPage.deleteApiResponse(apiURL);
  40 |     }
  41 | );
  42 | When(
  43 |     'I send a Post request {string}',
  44 |     async ({},payLoadName:string) => {
  45 |         const payLoad = getPayload(payLoadName);
  46 |         await apiPage.postApiResponse(apiURL, payLoad);
  47 |     }
  48 | );
```