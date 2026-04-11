
import{test,expect} from "../fixtures/fixtures.js"
import cred from "../testData/credentials.json"

test("Login to Application with valid creds",async function({loginPage}){
   
   await loginPage.goTo("https://freelance-learn-automation.vercel.app/login")
   await loginPage.enterEmail(cred.username)
   await loginPage.enterPassword(cred.password)
   await loginPage.clickOnLoginButton()
   await loginPage.assertUrlNotContain(/login/)

  // await expect(page).not.toHaveURL('/login')

     
   
   
   //await login.loginFunction("admin@email.com","admin@123")
   //await login.closeBrowser()



})