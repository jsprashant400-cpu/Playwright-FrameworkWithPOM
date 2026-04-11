import { BasePage } from "./BasePage/BasePage";

export class LoginPage extends BasePage {

     constructor(page){
        super(page)
       this.page=page
        this.emailField=this.page.locator("#email1")
        this.passwordField=this.page.locator("#password1")
        this.loginButton=this.page.locator("//button[text()='Sign in']")
        
    }
    
    async enterEmail(email){
     await this.emailField.fill(email);
    }

    async enterPassword(password){
     await this.passwordField.fill(password);
    }

    async clickOnLoginButton(){
      await  this.loginButton.click()
    }
     
    async closeBrowser(){
        await this.page.close()
    }
    
    async loginFunction(email,pass){
        await this.emailField.fill(email)
        await this.passwordField.fill(pass)
        await this.loginButton.click()
    }
    

}