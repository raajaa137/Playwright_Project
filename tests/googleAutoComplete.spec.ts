import {test, expect, Locator} from"@playwright/test"

test("click google search suggestion using for loop", async({page})=>
{
const searchText: string = "playwright courses"
const targetText: string = "playwright courses in chennai"

//CLOSING CHROME POPUP


await page.goto("https://www.google.com/")
const noChromeButton = page.getByRole("button",{name:"Do not use Chrome"})
if(await noChromeButton.isVisible())
{
    await noChromeButton.click()
}

const searchBox: Locator = page.getByRole("combobox", {name: "Search"})
await searchBox.fill(searchText)

const suggestions: Locator = page.getByRole("search")
.getByRole("listbox").getByRole("option")
await suggestions.first().waitFor({state:"visible"})

for(const item of await suggestions.all())
{
const text: string = await item.innerText()
const mainText = text.split("\n")[0].trim().toLowerCase()
if(mainText==targetText.toLowerCase())
{
await item.click()
}

}
})