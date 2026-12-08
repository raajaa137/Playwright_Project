import {test, expect} from "@playwright/test"
test.describe("Alerts", async()=>
{
    const url = ("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")

    test.beforeEach(async({page})=>{
        await page.goto(url)
    })

    

    test("simple alert", async({page})=>
    {
        page.once('dialog', async(dialog)=>{
        console.log(`Alert message: ${dialog.message()}`)
        expect(dialog.type()).toBe("alert")
        await page.waitForTimeout(2000)
        await dialog.accept()
        })
        await page.getByRole("button", {name:"Simple Alert"}).click()

    })

    test("Confirmation Alert", async({page})=>
    {
        page.once("dialog", async(dialog)=>
        {
            console.log(`dialog Message: ${dialog.message()}`)
            expect(dialog.type()).toBe("confirm")
            await page.waitForTimeout(2000)
            await dialog.dismiss()
        })
        await page.getByRole("button", {name: "Confirmation Alert"}).click()
        await page.waitForTimeout(2000)
        await expect(page.locator("#demo")).toHaveText("You pressed Cancel!")
    })

    test("Prompt Alert", async({page})=>
    {
        const inputText = "Playwright user"
        page.once("dialog", async(dialog)=>
        {
        console.log(`Prompt Alert: ${dialog.message()}`)
        expect(dialog.type()).toBe("prompt")
        await page.waitForTimeout(2000)
        await dialog.accept(inputText)
        })

        await page.waitForTimeout(2000)
        await page.getByRole("button", {name:"Prompt Alert"}).click()
        await expect(page.locator("#demo")).toContainText(inputText)

        
    })
    

})