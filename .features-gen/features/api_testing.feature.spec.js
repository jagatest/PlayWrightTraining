// Generated from: features\api_testing.feature
import { test } from "../../fixtures/fixture.ts";

test.describe('Api Testing', () => {

  test('Get call', { tag: ['@ApiGet_Test'] }, async ({ Given, When, request }) => { 
    await Given('I have the API endpoint "https://jsonplaceholder.typicode.com/users/1"', null, { request }); 
    await When('I send a get request 1'); 
  });

  test('delete call', { tag: ['@ApiDelete_Test'] }, async ({ Given, When, request }) => { 
    await Given('I have the API endpoint "https://jsonplaceholder.typicode.com/users/1"', null, { request }); 
    await When('I send a delete request 1'); 
  });

  test('Post call', { tag: ['@ApiPost_Test'] }, async ({ Given, When, request }) => { 
    await Given('I have the API endpoint "https://jsonplaceholder.typicode.com/posts"', null, { request }); 
    await When('I send a Post request "createdata"'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\api_testing.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@ApiGet_Test"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I have the API endpoint \"https://jsonplaceholder.typicode.com/users/1\"","stepMatchArguments":[{"group":{"start":24,"value":"\"https://jsonplaceholder.typicode.com/users/1\"","children":[{"start":25,"value":"https://jsonplaceholder.typicode.com/users/1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I send a get request 1","stepMatchArguments":[{"group":{"start":21,"value":"1"},"parameterTypeName":""}]}]},
  {"pwTestLine":11,"pickleLine":10,"tags":["@ApiDelete_Test"],"steps":[{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given I have the API endpoint \"https://jsonplaceholder.typicode.com/users/1\"","stepMatchArguments":[{"group":{"start":24,"value":"\"https://jsonplaceholder.typicode.com/users/1\"","children":[{"start":25,"value":"https://jsonplaceholder.typicode.com/users/1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I send a delete request 1","stepMatchArguments":[{"group":{"start":24,"value":"1"},"parameterTypeName":""}]}]},
  {"pwTestLine":16,"pickleLine":15,"tags":["@ApiPost_Test"],"steps":[{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given I have the API endpoint \"https://jsonplaceholder.typicode.com/posts\"","stepMatchArguments":[{"group":{"start":24,"value":"\"https://jsonplaceholder.typicode.com/posts\"","children":[{"start":25,"value":"https://jsonplaceholder.typicode.com/posts","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When I send a Post request \"createdata\"","stepMatchArguments":[{"group":{"start":22,"value":"\"createdata\"","children":[{"start":23,"value":"createdata","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end