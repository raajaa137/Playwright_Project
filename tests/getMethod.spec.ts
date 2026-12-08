import {test, expect, request} from "@playwright/test"

test("Get booking id", async({request}) =>
{
const getResponse = await request.get("https://restful-booker.herokuapp.com/booking")
expect(getResponse.status()).toBe(200)
const booking = await getResponse.json()
console.log(booking)

// for (const booking_ids of booking)
// {
//     console.log(booking_ids)
// }
// })

// booking.forEach((item:any) => {

//     console.log(item)
// });
    
});