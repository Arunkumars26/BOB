import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
 
class UpdatetrailPage {
  constructor(locators) {
    this.locators = locators;
  }
 
 UpdatetrailTestPage_207(){

   Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  return false;
});

    cy.get(this.locators.Type_Customer_Name).type("A");
    cy.wait(4000);
      cy.get(this.locators.ClickOn_submit).click();
    cy.wait(4000);
      cy.get(this.locators.Click_On_AccNumber).click();
    cy.wait(4000);
    cy.get(this.locators.ClickOn_Updatetrail).click();
    cy.wait(2000);


 }

 UpdatetrailTestPage_208(){

   Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  return false;
});

    cy.get(this.locators.Type_Customer_Name).type("A");
    cy.wait(4000);
      cy.get(this.locators.ClickOn_submit).click();
    cy.wait(4000);
      cy.get(this.locators.Click_On_AccNumber).click();
    cy.wait(4000);
    cy.get(this.locators.ClickOn_Updatetrail).click();
    cy.wait(2000);


 }

 UpdatetrailTestPage_209(){

   Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  return false;
});

    cy.get(this.locators.Type_Customer_Name).type("A");
    cy.wait(4000);
      cy.get(this.locators.ClickOn_submit).click();
    cy.wait(4000);
      cy.get(this.locators.Click_On_AccNumber).click();
    cy.wait(4000);
    cy.get(this.locators.ClickOn_Updatetrail).click();
    cy.wait(2000);
    
 }


}
 
export default UpdatetrailPage;