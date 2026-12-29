import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
import 'cypress-wait-until';


class DigitalIDCardPage {
  constructor(locators) {
    this.locators = locators;
  }

  DigitalIDCardTestPage_32(){

    cy.get(this.locators.ClickOn_Digital_IdCard_Head).click({force: true});
    cy.wait(2000);
     cy.get(this.locators.ClickOn_Digital_IdCard).click({force: true});
    cy.wait(2000);
    cy.contains("Vendor ID Card").should("be.visible");
    cy.wait(2000);

  }

  DigitalIDCardTestPage_33(){

    cy.get(this.locators.ClickOn_Digital_IdCard_Head).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickOn_Digital_IdCard).click({force: true});
    cy.wait(2000);
    cy.contains("Vendor ID Card").should("be.visible");
    cy.wait(2000);

cy.contains('Name of the Agent :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Name of the Agent:', '').trim(); // remove label
    cy.log('Name of the Agent is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
cy.wait(2000);

  cy.contains('Designation :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Designation :', '').trim(); // remove label
    cy.log('Designation is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  cy.contains('Agency Name :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Agency Name:', '').trim(); // remove label
    cy.log('Agency Name is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  cy.contains('ID Card No :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('ID Card No :', '').trim(); // remove label
    cy.log('ID Card No is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);


  cy.contains('Issue Date :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Issue Date :', '').trim(); // remove label
    cy.log('Issue Date is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);


  cy.contains('ID Card Valid Upto :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('ID Card Valid Upto :', '').trim(); // remove label
    cy.log('ID Card Valid Upto is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  cy.contains('Agent Contact No :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Agent Contact No :', '').trim(); // remove label
    cy.log('Agent Contact No is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  cy.contains('Emergency Contact No :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Emergency Contact No :', '').trim(); // remove label
    cy.log('Emergency Contact No is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  cy.contains('Blood Group :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Blood Group :', '').trim(); // remove label
    cy.log('Blood Group is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  cy.contains('Agency Address :')
  .invoke('text')
  .then((text) => {
    const agencyName = text.replace('Agency Address :', '').trim(); // remove label
    cy.log('Agency Address is: ' + agencyName); // <-- this will show in Cypress logs
    expect(agencyName).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);


  }

  DigitalIDCardTestPage_34(){

     cy.get(this.locators.ClickOn_Digital_IdCard_Head).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickOn_Digital_IdCard).click({force: true});
    cy.wait(2000);
    cy.contains("Vendor ID Card").should("be.visible");
    cy.wait(2000);
   cy.contains("Edit").should("not.exist");
   cy.wait(2000);
    cy.contains("Download").should("not.exist");
   cy.wait(2000);
  
  }

  DigitalIDCardTestPage_35(){

    cy.get(this.locators.ClickOn_Digital_IdCard_Head).click({force: true});
    cy.wait(2000);
    cy.get(this.locators.ClickOn_Digital_IdCard).click({force: true});
    cy.wait(2000);
    cy.contains("Vendor ID Card").should("be.visible");
    cy.wait(2000);
      cy.contains('ID Card No :')
  .invoke('text')
  .then((text) => {
    const IDCard = text.replace('ID Card No :', '').trim(); // remove label
    cy.log('ID Card No is: ' + IDCard); // <-- this will show in Cypress logs
    expect(IDCard).to.not.be.empty; // fail if blank
  });
  cy.wait(2000);

  }

 


}

export default DigitalIDCardPage;
