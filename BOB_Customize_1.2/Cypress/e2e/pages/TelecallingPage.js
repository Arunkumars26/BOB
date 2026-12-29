import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
 
class TelecallingPage {
  constructor(locators) {
    this.locators = locators;
  }
 
 TelecallingTestPage_179(){

    cy.get(this.locators.ClickOn_dashboard).click();
    cy.wait(2000);
    cy.contains("Telecaller Dashboard").click();
    cy.wait(3000);
     cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.contains("Today's Queue").should("be.visible");
    cy.wait(2000);
    cy.contains("Bird's Eye View for the Month of").should("be.visible");
    cy.wait(2000);

 }

 TelecallingTestPage_180(){

     cy.get(this.locators.ClickOn_dashboard).click();
    cy.wait(2000);
    cy.contains("Telecaller Dashboard").click();
    cy.wait(3000);
      cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.contains("Bird's Eye View for the Month of").should("be.visible");
    cy.wait(2000);
    cy.contains("Total Assigned").should("be.visible");
    cy.wait(2000);
     cy.contains("Workable Accounts").should("be.visible");
    cy.wait(2000);
    cy.contains("Connects (Unique)").scrollIntoView().should("be.visible");
    cy.wait(2000);
     cy.contains("Contact (Unique)").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("PTP").scrollIntoView().should("be.visible");
    cy.wait(2000);
     cy.contains("PTP Not Due").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Broken PTP").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Paid PTP").scrollIntoView().should("be.visible");
    cy.wait(2000);

 }

 TelecallingTestPage_181(){

 cy.get(this.locators.ClickOn_dashboard).click();
    cy.wait(2000);
    cy.contains("Telecaller Dashboard").click();
    cy.wait(3000);
      cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.contains("Today's Queue").should("be.visible");
    cy.wait(2000);
    cy.contains("Today's PTP").should("be.visible");
    cy.wait(2000);
     cy.contains("Workable Accounts").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Connects (Unique)").scrollIntoView().should("be.visible");
    cy.wait(2000);
     cy.contains("Contact (Unique)").should("be.visible");
    cy.wait(2000);
    cy.contains("PTP Confirmed Today").scrollIntoView().should("be.visible");
    cy.wait(2000);
     cy.contains("Rescheduled").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Broken").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Paid").scrollIntoView().should("be.visible");
    cy.wait(2000);
 }


}
 
export default TelecallingPage;