//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import LoginFrontPage from '../pages/LoginFrontPage';



describe('Login Page', () => {
   
    let loginfrontpage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('LoginFront').then(locators => {  
            loginfrontpage = new LoginFrontPage(locators); 
        });
    });

    it('Login Page - TC_ID_', () => {
           
                cy.wait(2000);
                loginfrontpage.visit();
                cy.wait(2000);
                loginfrontpage.LoginFrontTestPage_17();
          
                // loginPage.logout();
                         
            });
        });
