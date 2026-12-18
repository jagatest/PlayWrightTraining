# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\api_testing.feature.spec.js >> Api Testing >> Post call
- Location: .features-gen\features\api_testing.feature.spec.js:16:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 502
```

# Test source

```ts
  1  | import {APIRequestContext, expect} from '@playwright/test'
  2  | export class ApiPage{
  3  |     request: APIRequestContext
  4  |     constructor(request:APIRequestContext){
  5  |         this.request = request
  6  |     }
  7  | 
  8  |  async getApiResponse(url:string,id:number){
  9  |     const response=await this.request.get(url)
  10 |     const formattedResponse=await response.json()
  11 |     expect(response.status()).toBe(200)
  12 |     expect(formattedResponse.id).toBe(Number(id))
  13 |  }
  14 | 
  15 |  async deleteApiResponse(url:string){
  16 |     const response= await this.request.delete(url)
  17 |     expect(response.status()).toBe(200)
  18 |  }
  19 |  async postApiResponse(url:string, payload:any){
  20 |     const response= await this.request.post(url,{
  21 |         data:payload
  22 |     })
> 23 |     expect(response.status()).toBe(201)
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  24 |     const formattedResponse=await response.json()
  25 |     expect(formattedResponse.data).toBe(payload.createdata.userId)
  26 |  }
  27 | 
  28 |  async putApiResponse(url:string, payload:any){
  29 |     const response= await this.request.put(url,{data:payload})
  30 |     expect(response.status()).toBe(200)
  31 |     const formattedResponse=await response.json()
  32 |     expect(formattedResponse.data.id).toBe(payload.id)
  33 |  }
  34 | 
  35 |  async patchApiResponse(url:string, payload:any){
  36 |     const response= await this.request.patch(url,{data:payload})
  37 |     expect(response.status()).toBe(200)
  38 |     const formattedResponse=await response.json()
  39 |     expect(formattedResponse.data.id).toBe(payload.id)
  40 |  }
  41 | }
```