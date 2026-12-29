//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import ReportsPage from '../pages/ReportsPage';



describe('Reports - Performance Report - Able to download reports without selecting any field related to geography section. For branch & agency both', () => {
    let loginPage;
    let reportspage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('Reports').then(locators => {  
            reportspage = new ReportsPage(locators); 
        });
    });

    it('Reports - TC_NO_185', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                reportspage.ReportsTestPage_185();
                // loginPage.logout();
                         
            });
        });
    });