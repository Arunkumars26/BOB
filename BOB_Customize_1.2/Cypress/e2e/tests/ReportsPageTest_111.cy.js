//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import ReportsPage from '../pages/ReportsPage';


describe('TC_ID_111 - Reports - To Generate Supervisory report', () => {
    let loginPage;
    let reportsPage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('reportsPage').then(locators => {  
            reportsPage = new ReportsPage(locators); 
        });
    });

    it('TC_ID_111 - Reports - To Generate Supervisory report', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                cy.wait(15000);
                reportsPage.supervisoryReport111();
                //loginPage.logout();
                         
            });
        });
    });