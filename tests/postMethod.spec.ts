import {test, expect, request} from "@playwright/test"

test("Create booking (post method) ", async({request})=>{
    const requestBody = {
        
    "firstname" : "Karthik",
    "lastname" : "A",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-12-05",
        "checkout" : "2026-12-08"
    },
    "additionalneeds" : "Breakfast"
}
    

    const response = await request.post(
        "https://restful-booker.herokuapp.com/booking" , {data:requestBody})
     expect(response.status()).toBe(200)
    const createBooking = await response.json()
    console.log(createBooking.bookingid)
})