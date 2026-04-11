import{Helper} from '../utils/helper.js'
import{test,expect} from '../fixtures/fixtures.js'
import cred from '../testData/credentials.json'


test.describe("Category test",async ()=>{

    test("Add category details in Category Page",async ({loginPage,dashBoardPage})=>{

        const categoryName=`playwright_${Date.now()}`

   await loginPage.goTo("https://freelance-learn-automation.vercel.app/login")
   await loginPage.enterEmail(cred.username)
   await loginPage.enterPassword(cred.password)
   await loginPage.clickOnLoginButton()
   await loginPage.assertUrlNotContain(/login/) 
   

  const categoryPage=await dashBoardPage.navigateToManageCategories()
  
  await categoryPage.addCategory(categoryName)

  await categoryPage.verifyCategoryVisible(categoryName)

  await categoryPage.deleteCategory(categoryName)

  await categoryPage.verifyCategoryNotVisible(categoryName) 

  await categoryPage.switchToMainPage()

  await dashBoardPage.signOut()



    })
})
