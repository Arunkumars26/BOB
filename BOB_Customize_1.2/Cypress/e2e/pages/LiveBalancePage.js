import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
import 'cypress-wait-until';


class LiveBalancePage {
  constructor(locators) {
    this.locators = locators;
  }

  LiveBalanceTestPage_46(){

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
    cy.get(this.locators.ClickOn_CaseFinancials).click();
    cy.wait(3000);
    cy.contains("CBS Balance (INR, In Actual):").should("be.visible");
    cy.wait(2000);
    cy.get('.cbs-balance-section > .btn').should("be.visible");
    cy.wait(2000);

  }


 LiveBalanceTestPage_47(){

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
    cy.get(this.locators.ClickOn_CaseFinancials).click();
    cy.wait(3000);
      cy.get('.cbs-balance-section > .btn').click();
    cy.wait(2000);

      cy.contains('CBS Balance (INR, In Actual):')
  .invoke('text')
  .then((text) => {
    const CBS = text.replace('CBS Balance (INR, In Actual):', '').trim(); // remove label
    cy.log('CBS Balance (INR, In Actual) is: ' + CBS); // <-- this will show in Cypress logs
    expect(CBS).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

    cy.contains('Last Updated on :')
  .invoke('text')
  .then((text) => {
    const Last = text.replace('Last Updated on :', '').trim(); // remove label
    cy.log('Last Updated on : ' + Last); // <-- this will show in Cypress logs
    expect(Last).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);


 }


}

export default LiveBalancePage;
