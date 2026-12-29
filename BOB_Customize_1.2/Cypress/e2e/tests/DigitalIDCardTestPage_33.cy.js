//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import DigitalIDCardPage from '../pages/DigitalIDCardPage';



describe('DigitalID Card - ', () => {
    let loginPage;
    let digitalidcardpage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DigitalID').then(locators => {  
            digitalidcardpage = new DigitalIDCardPage(locators); 
        });
    });

    it('DigitalID Card TC_NO_32 - ', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                digitalidcardpage.DigitalIDCardTestPage_33();
                // loginPage.logout();
                         
            });
        });
    });