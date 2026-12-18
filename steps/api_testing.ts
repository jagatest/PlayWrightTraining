import {createBdd} from 'playwright-bdd';
import {test} from '../fixtures/fixture';
import {ApiPage} from '../pages/api_page';
import fs from 'fs';
import path from 'path';
const {Given, When, Then} = createBdd(test);
let apiPage: ApiPage;
let apiURL: string;
const payLoad=JSON.parse(fs.readFileSync(path.join(__dirname, '../features/test_data/apiTest.json'), 'utf8'));
function getPayload(payloadName: string) {
    const payload = payLoad[payloadName];

    if (!payload) {
        throw new Error(`Payload "${payloadName}" not found in JSON file`);
    }
    return payload;
}
    
Given(
    'I have the API endpoint {string}',
    async ({ request }, url: string) => {

        apiURL = url;

        apiPage = new ApiPage(request);
    }
);
When(
    'I send a get request {}',
    async ({}, id: number) => {

        await apiPage.getApiResponse(apiURL, id);
    }
);
When(
    'I send a delete request {}',
    async ({}, id: number) => {

        await apiPage.deleteApiResponse(apiURL);
    }
);
When(
    'I send a Post request {string}',
    async ({},payLoadName:string) => {
        const payLoad = getPayload(payLoadName);
        await apiPage.postApiResponse(apiURL, payLoad);
    }
);