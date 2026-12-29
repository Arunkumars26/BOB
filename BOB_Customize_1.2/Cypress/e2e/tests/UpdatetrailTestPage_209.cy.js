//import { readExcelFile } from '../utils/excelutils';
import { getTestData } from '../utils/testDataUtils';
import LoginPage from '../pages/LoginPage';
import { getLocators } from '../utils/locatorUtils';
import UpdatetrailPage from '../pages/UpdatetrailPage';



describe('Update Trail - ', () => {
    let loginPage;
    let updatetrailpage; 

    before(() => {
        // Load and set locators before any tests run
        getLocators('loginPage').then(locators => {
            loginPage = new LoginPage(locators);
        });

        getLocators('Updatetrail').then(locators => {  
            updatetrailpage = new UpdatetrailPage(locators); 
        });
    });

    it('Update Trail - TC_NO_209', () => {
        getTestData('loginData', 'login').then(user => {
            loginPage.login(user.Companyname, user.email, user.password);
                updatetrailpage.UpdatetrailTestPage_209();
                // loginPage.logout();
                         
            });
        });
    });