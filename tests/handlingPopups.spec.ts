import {test, expect, defineConfig} from "@playwright/test"

test("Handling multiple popups", async({page, context})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
    const popupPromise = await page.waitForEvent("popup")

    await page.getByRole("button",{name:"Popup Windows"}).click()
    await popupPromise.waitForLoadState()
    const allPopups = context.pages()
    console.log(`total popup pages: ${allPopups.length}`)
    for(let i=1;i<allPopups.length;i++)
    {
        const currentPopup = allPopups[i]
        await currentPopup.waitForLoadState()
        console.log(`popup ${i} URL`, currentPopup.url())
        console.log(`popup ${i} Title`, await currentPopup.title())
        await currentPopup.close()
    }
    await expect(page).toHaveURL(/testautomationpractice/)

    



})