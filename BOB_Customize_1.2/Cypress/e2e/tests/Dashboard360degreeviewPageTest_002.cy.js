//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import DashboardPage from '../pages/DashboardPage';



describe('Dashboard_TC_ID_002 - Dashboard(360 degree view) - Logged in user to find list of 20 fields in customer information section.', () => {
    let loginPage;
    let dashboardPage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('DashboardPage').then(locators => {  
            dashboardPage = new DashboardPage(locators); 
        });
    });

    it('Dashboard_TC_ID_002 - Dashboard(360 degree view) - Logged in user to find list of 20 fields in customer information section.', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                dashboardPage.dashboard_002();
                //loginPage.logout();
                         
            });
        });
    });