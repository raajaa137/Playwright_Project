import {test, expect, request} from "@playwright/test"

//Post, create token, put 

test ("All methods together", async({request})=>
{
    const requestPostMethod = {

    "firstname" : "KarthikRaja",
    "lastname" : "A",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-12-20",
        "checkout" : "2026-12-25"
    },
    "additionalneeds" : "Breakfast"
    }

    const postresponse = await request.post(
        "https://restful-booker.herokuapp.com/booking" , 
        {data: requestPostMethod}
    )
    expect(postresponse.status()).toBe(200)
    const createBooking = await postresponse.json()
    const bookingId = createBooking.bookingid
    console.log(createBooking)
    console.log(bookingId)

    //creating token
    const authToken = {
        
    "username" : "admin",
    "password" : "password123"

    }
    const tokenRequest = await request.post(
        "https://restful-booker.herokuapp.com/auth", {data:authToken})
        expect(tokenRequest.status()).toBe(200)
        const tokenResponse = await tokenRequest.json()
        const tokenId = tokenResponse.token
        console.log(tokenId)

        //update method

        const updaterecord = {
            "firstname" : "Santhosh",
    "lastname" : "Shivan",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2027-01-01",
        "checkout" : "2027-01-10"
    },
    "additionalneeds" : "Lunch"
        }

        const updateRequest = await request.put(
     `https://restful-booker.herokuapp.com/booking/${bookingId}` ,
     {
        headers: {
            cookie: `token = ${tokenId}`
        }, data: updaterecord
     }
     )
     expect(updateRequest.status()).toBe(200)
     const updateResponse = await updateRequest.json()
     console.log(updateResponse)

     // Partial update method

     const partialUpdateBooking = {
        "firstname" : "James",
        "lastname" : "Frank"
     }

     const partialUpdateRequest = await request.patch(
   `https://restful-booker.herokuapp.com/booking/${bookingId}` ,
    {
    headers : {
        cookie: `token = ${tokenId}`
    }, data: partialUpdateBooking
})
expect(partialUpdateRequest.status()).toBe(200)
const patchResponse = await partialUpdateRequest.json()
console.log(patchResponse) 
//Delete method
const deleteRequest = await request.delete(
`https://restful-booker.herokuapp.com/booking/${bookingId}` , 
{
    headers: {
        cookie:`token = ${tokenId}`
    }
})
expect(deleteRequest.status()).toBe(201)
const deleteResponse = deleteRequest.statusText()
console.log(deleteResponse)
})