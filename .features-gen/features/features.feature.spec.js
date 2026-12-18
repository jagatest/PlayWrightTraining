// Generated from: features\features.feature
import { test } from "../../fixtures/fixture.ts";

test.describe('Test the browser actions', () => {

  test('Launch the url', async ({ Given, Then, And, page }) => { 
    await Given('When i launch the url "https://demoqa.com"', null, { page }); 
    await Then('I go back', null, { page }); 
    await And('I come forward', null, { page }); 
    await And('I reload the page', null, { page }); 
    await And('I close the page', null, { page }); 
  });

  test('Click action', { tag: ['@button'] }, async ({ Given, When, buttons, page }) => { 
    await Given('When i launch the url "https://demoqa.com/buttons"', null, { page }); 
    await When('I perform the click actions', null, { buttons }); 
  });

  test('Handling TextBox', async ({ Given, Then, And, page }) => { 
    await Given('When i launch the url "https://demoqa.com/text-box"', null, { page }); 
    await Then('When I fill the forms', null, { page }); 
    await And('I Clear Permanent address TextBox', null, { page }); 
    await And('Copy paste Current address into Permanent Address', null, { page }); 
  });

  test('Upload and Download', async ({ Given, When, And, page }) => { 
    await Given('When i launch the url "https://demoqa.com/upload-download"', null, { page }); 
    await When('Upload the file "PlayWrightProject/NewP.js"', null, { page }); 
    await And('Download the file', null, { page }); 
  });

  test('Handle Radio buttons', { tag: ['@RadioButton'] }, async ({ Given, page }) => { 
    await Given('When i launch the url "https://demoqa.com/radio-button"', null, { page }); 
    await Given('When I click the radio button', null, { page }); 
  });

  test('Handle Alerts', { tag: ['@clickAlerts'] }, async ({ Given, When, page }) => { 
    await Given('When i launch the url "https://demoqa.com/alerts"', null, { page }); 
    await When('I click the Alerts Click me button', null, { page }); 
  });

  test('Handle the Droppable', { tag: ['@Droppable'] }, async ({ Given, When, And, page }) => { 
    await Given('When i launch the url "https://demoqa.com/droppable"', null, { page }); 
    await When('dropping the Simple Droppable', null, { page }); 
    await And('when dropping the Accept and Not Acceptable Droppable', null, { page }); 
    await And('when dropping the Prevent Propagation', null, { page }); 
    await And('when dropping the Revert Droppable', null, { page }); 
  });

  test('Handle Mouse Over', async ({ Given, When, page }) => { 
    await Given('When i launch the url "http://uitestingplayground.com/mouseover"', null, { page }); 
    await When('I perform the mouseover', null, { page }); 
  });

  test('Handle Scroll action', { tag: ['@scrollAction'] }, async ({ Given, When, page }) => { 
    await Given('When i launch the url "https://www.anz.com.au/personal/home-loans/calculators-tools/borrowing-power-calculator/"', null, { page }); 
    await When('I perform the scroll actions', null, { page }); 
  });

  test('Handle Multiple Pages', { tag: ['@mynthrapage'] }, async ({ Given, When, And, page }) => { 
    await Given('When i launch the url "https://www.myntra.com/men-tshirts"', null, { page }); 
    await When('I click the product 1 and select size', null, { page }); 
    await And('select product 2 and select size', null, { page }); 
  });

  test('Login action', { tag: ['@login2'] }, async ({ Given, When, page }) => { 
    await Given('When i launch the url "https://www.saucedemo.com/"', null, { page }); 
    await When('I read data from JSON', null, { page }); 
    await When('I read data from xl/csv', null, { page }); 
  });

  test('Login action env', { tag: ['@login_env'] }, async ({ Given, page }) => { 
    await Given('When i launch the url', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\features.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com\"","children":[{"start":23,"value":"https://demoqa.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Outcome","textWithKeyword":"Then I go back","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"And I come forward","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"And I reload the page","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"And I close the page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":10,"tags":["@button"],"steps":[{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com/buttons\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com/buttons\"","children":[{"start":23,"value":"https://demoqa.com/buttons","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I perform the click actions","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":20,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com/text-box\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com/text-box\"","children":[{"start":23,"value":"https://demoqa.com/text-box","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then When I fill the forms","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And I Clear Permanent address TextBox","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"And Copy paste Current address into Permanent Address","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":21,"tags":[],"steps":[{"pwStepLine":27,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com/upload-download\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com/upload-download\"","children":[{"start":23,"value":"https://demoqa.com/upload-download","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When Upload the file \"PlayWrightProject/NewP.js\"","stepMatchArguments":[{"group":{"start":16,"value":"\"PlayWrightProject/NewP.js\"","children":[{"start":17,"value":"PlayWrightProject/NewP.js","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And Download the file","stepMatchArguments":[]}]},
  {"pwTestLine":32,"pickleLine":27,"tags":["@RadioButton"],"steps":[{"pwStepLine":33,"gherkinStepLine":28,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com/radio-button\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com/radio-button\"","children":[{"start":23,"value":"https://demoqa.com/radio-button","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":29,"keywordType":"Context","textWithKeyword":"Given When I click the radio button","stepMatchArguments":[]}]},
  {"pwTestLine":37,"pickleLine":32,"tags":["@clickAlerts"],"steps":[{"pwStepLine":38,"gherkinStepLine":33,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com/alerts\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com/alerts\"","children":[{"start":23,"value":"https://demoqa.com/alerts","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When I click the Alerts Click me button","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":37,"tags":["@Droppable"],"steps":[{"pwStepLine":43,"gherkinStepLine":38,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://demoqa.com/droppable\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://demoqa.com/droppable\"","children":[{"start":23,"value":"https://demoqa.com/droppable","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When dropping the Simple Droppable","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"And when dropping the Accept and Not Acceptable Droppable","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"And when dropping the Prevent Propagation","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And when dropping the Revert Droppable","stepMatchArguments":[]}]},
  {"pwTestLine":50,"pickleLine":45,"tags":[],"steps":[{"pwStepLine":51,"gherkinStepLine":46,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"http://uitestingplayground.com/mouseover\"","stepMatchArguments":[{"group":{"start":22,"value":"\"http://uitestingplayground.com/mouseover\"","children":[{"start":23,"value":"http://uitestingplayground.com/mouseover","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":52,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When I perform the mouseover","stepMatchArguments":[]}]},
  {"pwTestLine":55,"pickleLine":50,"tags":["@scrollAction"],"steps":[{"pwStepLine":56,"gherkinStepLine":51,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://www.anz.com.au/personal/home-loans/calculators-tools/borrowing-power-calculator/\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://www.anz.com.au/personal/home-loans/calculators-tools/borrowing-power-calculator/\"","children":[{"start":23,"value":"https://www.anz.com.au/personal/home-loans/calculators-tools/borrowing-power-calculator/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":57,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When I perform the scroll actions","stepMatchArguments":[]}]},
  {"pwTestLine":60,"pickleLine":55,"tags":["@mynthrapage"],"steps":[{"pwStepLine":61,"gherkinStepLine":56,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://www.myntra.com/men-tshirts\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://www.myntra.com/men-tshirts\"","children":[{"start":23,"value":"https://www.myntra.com/men-tshirts","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":57,"keywordType":"Action","textWithKeyword":"When I click the product 1 and select size","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"And select product 2 and select size","stepMatchArguments":[]}]},
  {"pwTestLine":66,"pickleLine":63,"tags":["@login2"],"steps":[{"pwStepLine":67,"gherkinStepLine":64,"keywordType":"Context","textWithKeyword":"Given When i launch the url \"https://www.saucedemo.com/\"","stepMatchArguments":[{"group":{"start":22,"value":"\"https://www.saucedemo.com/\"","children":[{"start":23,"value":"https://www.saucedemo.com/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":68,"gherkinStepLine":65,"keywordType":"Action","textWithKeyword":"When I read data from JSON","stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"When I read data from xl/csv","stepMatchArguments":[]}]},
  {"pwTestLine":72,"pickleLine":69,"tags":["@login_env"],"steps":[{"pwStepLine":73,"gherkinStepLine":70,"keywordType":"Context","textWithKeyword":"Given When i launch the url","stepMatchArguments":[]}]},
]; // bdd-data-end