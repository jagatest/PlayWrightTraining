Feature: Test the browser actions
Scenario: Launch the url 
Given When i launch the url "https://demoqa.com"
Then I go back
And I come forward
And I reload the page
And I close the page

@button
Scenario: Click action
Given When i launch the url "https://demoqa.com/buttons"
When I perform the click actions

Scenario: Handling TextBox
Given When i launch the url "https://demoqa.com/text-box"
Then  When I fill the forms
And I Clear Permanent address TextBox
And Copy paste Current address into Permanent Address


Scenario: Upload and Download
Given When i launch the url "https://demoqa.com/upload-download"
When Upload the file "PlayWrightProject/NewP.js"
And Download the file

@RadioButton
Scenario: Handle Radio buttons
Given When i launch the url "https://demoqa.com/radio-button"
Given When I click the radio button

@clickAlerts
Scenario: Handle Alerts
Given When i launch the url "https://demoqa.com/alerts"
When I click the Alerts Click me button

@Droppable
Scenario: Handle the Droppable
Given When i launch the url "https://demoqa.com/droppable"
When dropping the Simple Droppable
And when dropping the Accept and Not Acceptable Droppable
And when dropping the Prevent Propagation
And when dropping the Revert Droppable


Scenario: Handle Mouse Over
Given When i launch the url "http://uitestingplayground.com/mouseover"
When I perform the mouseover

@scrollAction
Scenario: Handle Scroll action
Given When i launch the url "https://www.anz.com.au/personal/home-loans/calculators-tools/borrowing-power-calculator/"
When I perform the scroll actions

@mynthrapage
Scenario: Handle Multiple Pages
Given When i launch the url "https://www.myntra.com/men-tshirts"
When I click the product 1 and select size
And select product 2 and select size



@login2
Scenario: Login action
Given When i launch the url "https://www.saucedemo.com/"
When I read data from JSON
When I read data from xl/csv

@login_env
Scenario: Login action env
Given When i launch the url 