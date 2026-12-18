Feature: Api Testing

@ApiGet_Test
Scenario: Get call
Given I have the API endpoint "https://jsonplaceholder.typicode.com/users/1"
When I send a get request 1


@ApiDelete_Test
Scenario: delete call
Given I have the API endpoint "https://jsonplaceholder.typicode.com/users/1"
When I send a delete request 1

@ApiPost_Test
Scenario: Post call
Given I have the API endpoint "https://jsonplaceholder.typicode.com/posts"
When I send a Post request "createdata"




