
import{test,expect} from "../fixtures/fixtures.js"
import course from "../testData/course.json"
import cred from "../testData/credentials.json"

test.describe("Adding new course",async ()=>{

test("Login to Application with valid creds",async function({loginPage,coursePage}){
   
   await loginPage.goTo("https://freelance-learn-automation.vercel.app/login")
   await loginPage.enterEmail(cred.username)
   await loginPage.enterPassword(cred.password)
   await loginPage.clickOnLoginButton()
   await loginPage.assertUrlNotContain(/login/)

   
   await coursePage.clickOnManage()
   await coursePage.clickOnManageCourse()
   await coursePage.clickOnAddNewCourse()

   await coursePage.fileUpload(course.thumbnail)
   await coursePage.enterCourseName(`${course.courseName}_${Date.now()}`)
   await coursePage.enterDescription(course.description)
   await coursePage.enterInstructor(course.instructorName)
   await coursePage.enterPrice(course.price)
   await coursePage.selectCategory(course.category)
   await coursePage.clickOnSaveButton()
 
   await coursePage.wait(3000)
   await coursePage.clickOnCourseNameCheckbox()
   await coursePage.clickOnDeletebutton()

   await coursePage.signOut()


   

})
})