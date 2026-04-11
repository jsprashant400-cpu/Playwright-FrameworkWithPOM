import { BasePage } from "./BasePage/BasePage"


export class RegistrationPage extends BasePage{

    constructor(page){
    super(page)
    this.newUserField=this.page.locator("//a[text()='New user? Signup']")
    this.nameField=this.page.locator("#name")
    this.emailField=this.page.locator("#email")
    this.passwordField=this.page.locator("#password")
    this.stateDropdown=this.page.locator("#state")
    this.hobbiesDropdown=this.page.locator("#hobbies")
    this.signUpButton=this.page.locator("//button[text()='Sign up']")
    this.successfulMessage=this.page.locator("//div[text()='Signup successfully, Please login!']")


    }
    
    async enterName(name){
        await this.nameField.fill(name)
    }
  
    async enterEmail(email){
        await this.emailField.fill(email)
    }
   
    async enterPassword(pass){
        await this.passwordField.fill(pass)
    }
   
    async clickOnSignUpButton(){
        await this.signUpButton.click()
    }
   

    async clickOnNewUser(){
      await this.newUserField.click()
    }
    
    async clickOnInterestCheckbox(interests){
    await this.page.locator(`//label[text()='${interests}']//preceding::input[1]`).click()
    }
    
    async clickonGender(gender){
    await this.page.locator(`//input[@value='${gender}']`).click()    
    }
   
    async selectState(stateName){
     await this.stateDropdown.selectOption({value:stateName})   
    }

    async selectHobbies(hobbyNames){
     await this.hobbiesDropdown.selectOption(hobbyNames)   
    }

    

    async sucessfulMessageVisible(){
    await this.waitForVisible(this.successfulMessage,10000)
    }
}