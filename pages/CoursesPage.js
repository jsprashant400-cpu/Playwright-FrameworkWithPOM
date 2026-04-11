import{BasePage} from './BasePage/BasePage.js'

export class coursesPage extends BasePage{
   
    /**
    * 
    * @param {import("@playwright/test".Page)}page; 
    */

    constructor(page){
        super(page)
        this.page=page
        this.managebutton=this.page.locator("//span[text()='Manage']")
        this.manageCoursesOption=this.page.locator("//a[text()='Manage Courses']")
        this.addNewCourse=this.page.getByText("Add New Course ")
        this.chooseFile=this.page.locator("#thumbnail")
        this.courseNameField=this.page.locator("#name")
        this.courseDescription=this.page.locator("#description")
        this.instructorTextfield=this.page.locator("#instructorNameId")
        this.priceTextfield=this.page.locator("#price")
        this.category=this.page.locator("//div[text()='Select Category']")
        this.saveButton=this.page.getByText("Save") 

        this.courseNamecheckbox=this.page.locator("//td[contains(text(),'Playwright Automation')]/preceding::div/input[@type='checkbox']")
        this.deletebutton=this.page.locator("//td[contains(text(),'Playwright Automation')]/following::td/button[text()='Delete']")
        

    }
 
    async clickOnCourseNameCheckbox(){
        await this.courseNamecheckbox.nth(0).click()
      }

      async clickOnDeletebutton(){
        await this.deletebutton.nth(0).click()
      }
      
      async fileUpload(path){
        await this.chooseFile.setInputFiles(path)
      }
  
 

      async enterCourseName(cName){
        await this.courseNameField.fill(cName)
    }

    async enterDescription(cDesc){
        await this.courseDescription.fill(cDesc)
    }
       
    async enterInstructor(cInstructor){
        await this.instructorTextfield.fill(cInstructor)
    }
   

    async clickOnManage(){
        await this.managebutton.click()
    }

    async clickOnManageCourse(){
        await this.manageCoursesOption.click()
    }
     
    async clickOnAddNewCourse(){
        await this.addNewCourse.click()
    }

    async enterPrice(price){
        await this.priceTextfield.fill("")
        await this.priceTextfield.fill(price)
    }

    async selectCategory(category){
        await this.category.click()
        await this.page.locator(`//button[text()='${category}']`).click()
    }

    async clickOnSaveButton(){
        await this.saveButton.click()
    }
    
}