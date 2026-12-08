import {test, expect, request} from "@playwright/test"

test("Create Token", async({request})=>
{
    const tokenRequest = {
        
    "username" : "admin",
    "password" : "password123"
}
const  tokenResponse  = await request.post(
    "https://restful-booker.herokuapp.com/auth" , {data: tokenRequest})
    expect(tokenResponse.status()).toBe(200)
    const token = await tokenResponse.json()
    console.log(token)
    }

)