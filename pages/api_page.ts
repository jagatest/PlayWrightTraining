import {APIRequestContext, expect} from '@playwright/test'
export class ApiPage{
    request: APIRequestContext
    constructor(request:APIRequestContext){
        this.request = request
    }

 async getApiResponse(url:string,id:number){
    const response=await this.request.get(url)
    const formattedResponse=await response.json()
    expect(response.status()).toBe(200)
    expect(formattedResponse.id).toBe(Number(id))
 }

 async deleteApiResponse(url:string){
    const response= await this.request.delete(url)
    expect(response.status()).toBe(200)
 }
 async postApiResponse(url:string, payload:any){
    const response= await this.request.post(url,{
        data:payload
    })
    expect(response.status()).toBe(201)
    const formattedResponse=await response.json()
    expect(formattedResponse.data).toBe(payload.createdata.userId)
 }

 async putApiResponse(url:string, payload:any){
    const response= await this.request.put(url,{data:payload})
    expect(response.status()).toBe(200)
    const formattedResponse=await response.json()
    expect(formattedResponse.data.id).toBe(payload.id)
 }

 async patchApiResponse(url:string, payload:any){
    const response= await this.request.patch(url,{data:payload})
    expect(response.status()).toBe(200)
    const formattedResponse=await response.json()
    expect(formattedResponse.data.id).toBe(payload.id)
 }
}