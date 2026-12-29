//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import TelecallingPage from '../pages/TelecallingPage';



describe('Telecalling Dashboard - user see the sub-elements in the Todays queue', () => {
    let loginPage;
    let telecallingpage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('Telecalling').then(locators => {  
            telecallingpage = new TelecallingPage(locators); 
        });
    });

    it('Telecalling Dashboard - TC_NO_181', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                telecallingpage.TelecallingTestPage_181();
                // loginPage.logout();
                         
            });
        });
    });