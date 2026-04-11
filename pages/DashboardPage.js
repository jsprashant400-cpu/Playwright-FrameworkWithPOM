import { BasePage } from "./BasePage/BasePage";
import {CategoryPage} from "./CategoryPage"

export class DashboardPage extends BasePage
{

    constructor(page){
      super(page)  
      this.manageButton=this.page.getByText("Manage",{ exact: true })
      this.manageCoursesOption=this.page.getByText("Manage Courses",{ exact: true })
      this.manageCategoryOption=this.page.getByText("Manage Categories",{ exact: true })
      this.cartButton=this.page.getByText("Cart")
    }

    async hoverOnManage(){
       await this.manageButton.hover() 
    }

    async clickOnCourse(){
       await this.manageCoursesOption.click() 
    }

    async clickOnCategory(){
       await this.manageCategoryOption.click() 
    }

        async clickOnManage(){
       await this.manageButton.click() 
    }



 async navigateToManageCategories()
 {
    await this.hoverOnManage()
    const [newTab]=await Promise.all([
        this.page.waitForEvent("popup"),
        this.manageCategoryOption.click()
    ])

    await newTab.waitForLoadState("networkidle")
    console.log("new tab title: "+ await newTab.title())
    console.log("new tab url: "+ newTab.url())
   return new CategoryPage(newTab)

 }
}