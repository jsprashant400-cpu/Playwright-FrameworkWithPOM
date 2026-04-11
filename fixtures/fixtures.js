import {test as base,expect} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage.js";
import { RegistrationPage } from "../pages/RegistrationPage.js";
import { Helper } from "../utils/helper.js";
import { coursePage, coursesPage } from "../pages/CoursesPage.js";
import { DashboardPage } from "../pages/DashboardPage.js";



/**@type {import('@playwright/test').TestType<CustomFixtures & import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions, import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions>}*/


const test=base.extend({

    loginPage: async ({page}, use) => {
        console.log("Running Fixture For Login Page");
        const loginPage = new LoginPage(page);
        // whatever you write before use will be executed before each test
        await use(loginPage)
        // whatever you write after use will be executed after each test
    },
    
        registrationPage: async ({page}, use) => {
        console.log("Running Registration Fixture For Test");
        const registrationPage = new RegistrationPage(page);
        await use(registrationPage)
    }, 
        
        email: async ({page}, use) => {
        console.log("Running Fixture For email");
        const email = new Helper();
        await use(email)
    },
    coursePage: async ({page}, use) => {
        console.log("Running Fixture For course page");
        const coursePage = new coursesPage(page);
        await use(coursePage)
    },
    dashBoardPage: async ({page}, use) => {
        console.log("Running Fixture For course page");
        const dashBoardPage = new DashboardPage(page);
        await use(dashBoardPage)
    }

    });

export{test,expect}