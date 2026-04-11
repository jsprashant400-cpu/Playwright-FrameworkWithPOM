import { BasePage } from "./BasePage/BasePage";

export class CategoryPage extends BasePage
{

    constructor(page){
      super(page)  
      this.addNewCategorybutton=this.page.getByText("Add New Category ",{exact:true})
    
    }

    async clickOnAddCategory(){
     await this.addNewCategorybutton.click()
    }

    async addCategory(name)
    {
     await this.acceptDialog(name)
     await this.addNewCategorybutton.click()
    }

    async deleteCategory(name)
    {
     await this.page.locator(`//td[text()='${name}']/following::button[1]`).click()
     await this.page.locator("//button[text()='Delete']").click()
    }
    
    async verifyCategoryVisible(name)
    {
        await this.assertVisible(this.page.getByText(name,{exact:true}))
    }

    async verifyCategoryNotVisible(name)
    {
        await this.assertNotVisible(this.page.getByText(name,{exact:true}))
    }
}