import{Helper} from '../utils/helper.js'
import{test,expect} from '../fixtures/fixtures.js'
import testData from '../testData/registration.json'

test.describe("New user Registration Test",()=>{

for(let data of testData ){
test(`Create New User Using POM ${data.name}`,async ({registrationPage})=>{
   
    await registrationPage.goTo("https://freelance-learn-automation.vercel.app/login")
    await registrationPage.clickOnNewUser()
    await registrationPage.enterName(data.name)
    await registrationPage.enterEmail(`${data.email}_${Date.now()}@email.com`)
    await registrationPage.enterPassword(data.password)
    await registrationPage.clickOnInterestCheckbox("PHP")
    await registrationPage.clickonGender("Female")
    await registrationPage.selectState(data.state)
    await registrationPage.selectHobbies(data.hobbies)
    await registrationPage.clickOnSignUpButton()


    
    await registrationPage.assertUrlNotContain(/signup/)
    
    await registrationPage.sucessfulMessageVisible()
  
    

})
}
})

