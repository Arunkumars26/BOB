//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import LiveBalancePage from '../pages/LiveBalancePage';



describe('Dashboard - Case financials -live balance - user see the CBS balance and the Updated time And click on refresh button it show the live balance and the live updated time', () => {
    let loginPage;
    let livebalancepage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('LiveBalance').then(locators => {  
            livebalancepage = new LiveBalancePage(locators); 
        });
    });

    it('Live Balance TC_ID_47 - case financials', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                cy.wait(30000);
                livebalancepage.LiveBalanceTestPage_47();
          
                // loginPage.logout();
                         
            });
        });
    });