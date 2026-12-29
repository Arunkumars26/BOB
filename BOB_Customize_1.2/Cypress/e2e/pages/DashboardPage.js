import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
import '@4tw/cypress-drag-drop';


class DashboardPage {
  constructor(locators) {
    this.locators = locators;
  }

  dashboard_001() {
    Cypress.on("uncaught:exception", (err, runnable) => {
      if (err.message.includes("Cannot set properties of null (setting 'innerHTML')")) {
        return false; // returning false here prevents Cypress from failing the test
      }
    });
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(5000);
    cy.get(this.locators.customerID).type('IG1V00019');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('Search Results').should("be.visible");
    cy.wait(500);
    cy.get(this.locators.clickOnAccountNo).click();
    cy.wait(1000);
    cy.contains('Customer Information').should("be.visible");
    cy.wait(500);
    cy.contains('Financial Details').should("be.visible");
    cy.wait(500);
    cy.contains('Account Details').scrollIntoView().should('be.visible');
    cy.wait(500);
  }

  dashboard_002() {
    Cypress.on("uncaught:exception", (err, runnable) => {
      if (err.message.includes("Cannot set properties of null (setting 'innerHTML')")) {
        return false; // returning false here prevents Cypress from failing the test
      }
    });
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(5000);
    cy.get(this.locators.customerID).type('IG1V00019');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('Search Results').should("be.visible");
    cy.wait(500);
    cy.get(this.locators.clickOnAccountNo).click();
    cy.wait(1000);
    function verifyField(label) {
      cy.contains('td', label)     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });
    }

    // usage
    verifyField('A/c ID:');
    verifyField('CIF ID:');
    verifyField('Customer Name:');
    verifyField('Gender:');
    verifyField('DOB:');
    verifyField('Branch:');
    verifyField('RM_Product:');
    verifyField('Scheme_Description:');
    verifyField('Customer Segment:');
    verifyField('Allocation User ID:');
    cy.wait(500);
  }

  dashboard_003() {
    Cypress.on("uncaught:exception", (err, runnable) => {
      if (err.message.includes("Cannot set properties of null (setting 'innerHTML')")) {
        return false; // returning false here prevents Cypress from failing the test
      }
    });
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(5000);
    cy.get(this.locators.customerID).type('IG1V00019');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('Search Results').should("be.visible");
    cy.wait(500);
    cy.get(this.locators.clickOnAccountNo).click();
    cy.wait(2000);
    cy.contains('Financial Details').should("be.visible");
    cy.wait(500);
    cy.get('.show-more2').click();
    function verifyField(label) {
      cy.contains('SMA:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });
        cy.contains('Sanction Date:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });   

    }
    verifyField('SMA:');
    verifyField('Sanction Date:');
    cy.wait(500);

  }

    dashboard_004() {
    Cypress.on("uncaught:exception", (err, runnable) => {
      if (err.message.includes("Cannot set properties of null (setting 'innerHTML')")) {
        return false; // returning false here prevents Cypress from failing the test
      }
    });
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(5000);
    cy.get(this.locators.customerID).type('IG1V00019');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('Search Results').should("be.visible");
    cy.wait(500);
    cy.get(this.locators.clickOnAccountNo).click();
    cy.wait(2000);
    cy.contains('Account Details').scrollIntoView().should('be.visible');
    cy.wait(500);
    cy.get('.show-more3').click();
    function verifyField(label) {
      cy.contains('Scheme Code:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });
        cy.contains('Interest Rate:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });
        cy.contains('Tenure in Months:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });
        cy.contains('Account Open Date:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });  
        cy.contains('Installment Start Date:')     // find the <td> that has the label
        .next()                    // move to the next <td> (the value)
        .invoke('text')
        .then(text => {
          const value = text.trim();
          expect(value, `${label} should not be empty`).to.not.be.empty;
        });        

    }
    verifyField('Scheme Code:');
    verifyField('Interest Rate:');
    verifyField('Tenure in Months:');
    verifyField('Account Open Date:');
    verifyField('Installment Start Date:');
    cy.wait(500);

  }

  searchAccountLoan_066() {
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(500);
    cy.get(this.locators.customerID).type('IG1V00019');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('Search Results').should("be.visible");
    cy.wait(3000);
  }

  searchAccountLoan_067() {
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(500);
    cy.get(this.locators.customerID).type('IG1V00019');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('Search Results').should("be.visible");
    cy.wait(500);
    cy.get(this.locators.clickOnAccountNo).click();
    cy.wait(500);


  }

  searchAccountLoan_068() {
    cy.wait(500);
    cy.get('#radios-0').click();
    cy.wait(500);
    cy.get(this.locators.customerID).type('567564355');
    cy.wait(500);
    cy.get(this.locators.search).click();
    cy.wait(500);
    cy.contains('No records were found for searched criteria. Please change the search criteria').should("be.visible");
    cy.wait(500);


  }

}

export default DashboardPage;
