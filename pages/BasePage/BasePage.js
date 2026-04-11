import { test,expect } from "@playwright/test";

export class BasePage{

    constructor(page){
        
        this.page=page
    }


    async refreshPage(){
     await this.page.refresh();
    }

    async goBack(){
     await this.page.goBack();
    }

    /**
     * 
     * @param {import {"@playwright/test"}.Locator} page 
     */

    async goTo(URL){
    await this.page.goto(URL)
    }

    async goForward(){
    await this.page.goForward()
    }
    
    /**
     * 
     * @param {import"@playwright/test".page}page
     */

    async getCurrenctURL(URL){
    return this.page.goTo(URL)
    }

    async getCurrenctTitle(URL){
    return this.page.getCurrenctTitle()
    }

    /**
     * 
     * @param {import"@playwright/test".page} pattern 
     */

    async assertUrlNotContain(pattern){
          await expect(this.page).not.toHaveURL(pattern);
    }

    /**
     * 
     * @param {import"@playwright/test".locator} locator 
     * @param {number} timeOut 
     */
    
    
    async waitForVisible(locator,timeOut){
      await locator.waitFor({state:"visible",timeOut:10000})
    }

    async waitForInvisible(locator,timeOut){
      await locator.waitFor({state:"hidden",timeOut:10000})
    }

    /**
     * 
     * @param {number} timeOut 
     */

     async wait(msec){
     await this.page.waitForTimeout(msec)
     }
     
    
     async assertVisible(locator)
    {
        await expect(locator).toBeVisible()
    }

       async assertNotVisible(locator)
    {
        await expect(locator).not.toBeVisible()
    }


    async acceptDialog(text)
    {
     this.page.once("dialog",async dialog=>
    {
      await dialog.accept(text)
    })
    }
 
    async switchToMainPage()
    {
      const pages=this.page.context().pages()
      await this.page.close()
      await pages[0].bringToFront()
    }
    
    async signOut(){
      await this.page.locator("//img[@alt='menu']").click();
      await this.page.locator("//button[text()='Sign out']").click();

    } 

    async acceptDialog(text)
    {
        this.page.once("dialog", async dialog =>
        {
            await dialog.accept(text)
        })
    }

     async dismissDialog(text)
    {
        this.page.once("dialog", async dialog =>
        {
            await dialog.dismiss()
        })
    }

    async switchToMainPage()
    {
        const pages = this.page.context().pages()
        await this.page.close()
        await pages[0].bringToFront()
    }
    
}