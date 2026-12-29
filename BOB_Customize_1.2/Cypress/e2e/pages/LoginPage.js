import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
 
class LoginPage {
  constructor(locators) {
    this.locators = locators;
  }
 
  visit() {
    getBaseUrl().then((baseUrl) => {
      console.log('Visiting URL:', baseUrl);
      cy.visit(baseUrl);
    });
  }
 
  fillcompanyname(Companyname) {
    cy.get(this.locators.companynameInput).type(Companyname);
    cy.wait(1000);
  }
 
  clickCompanyname() {
    cy.get(this.locators.ClickonCompanyName).click();
    cy.wait(1000)
  }
 
  ClickUsers(){
   cy.get('[value="ldapgrant"]').click();
   cy.wait(1000);


  }


  fillUsername(email) {
    cy.get(this.locators.usernameInput).type(email).click();
    cy.wait(500);
  }
 
  fillPassword(password) {
    cy.get(this.locators.passwordInput).type(password);
    cy.wait(3000);
  }

  seepassword(){
    cy.get('.fa').click();
    cy.wait(1000);
  }

  EnterOTP(){
    cy.get('.modal-body > .form-group > .form-control').type(560062);
    cy.wait(1000);
    cy.get('.btn-success').click();
    cy.wait(3000);


  }
 
  submit() {
    cy.get(this.locators.signinButton).click();
    cy.wait(3000);
  }
 
  verifyLoginSuccess() {
    return cy.get(this.locators.dashboard).then(() => {});
  }
 
  login(Companyname, email, password) {
    this.visit();
   
    this.ClickUsers();
    this.fillUsername(email);
    this.fillPassword(password);
    this.seepassword();
     this.submit();
    this.EnterOTP();

  }
 
  login1(Companyname, email, password) {
    this.visit();
  
    this.ClickUsers();
    this.fillUsername(email);
    this.fillPassword(password);
    this.seepassword();
    this.submit();
    cy.wait(1500);
    this.submit();

  }
 
  logout() {
    // Implement logout functionality here
    cy.wait(900);
    cy.get(this.locators.profile).click( {force: true});
    cy.get(this.locators.logoutButton).click( {force: true});
    cy.wait(2000); // Adjust wait time if necessary
  }
}
 
export default LoginPage;