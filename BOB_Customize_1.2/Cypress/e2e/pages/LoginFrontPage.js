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
 
  LoginFrontTestPage_11(){

     cy.get('[value="ldapgrant"]').click();
   cy.wait(1000);
    cy.get(this.locators.ClickOn_AgencyStaff_Radio).click();
   cy.wait(1000);
    cy.get(this.locators.usernameInput).type("AD1234");
    cy.wait(500);
    cy.get(this.locators.passwordInput).type("123@asAS");
    cy.wait(3000);
     cy.get(this.locators.signinButton).click();
    cy.wait(2000);
    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'User either does not exist or is not confirmed');
       cy.wait(1000);

  }

  LoginFrontTestPage_12(){

     cy.get('[value="ldapgrant"]').click();
   cy.wait(1000);
    cy.get(this.locators.usernameInput).type("AD1234");
    cy.wait(500);
    cy.get(this.locators.passwordInput).type("123@asAS");
    cy.wait(3000);
     cy.get(this.locators.signinButton).click();
    cy.wait(2000);  
     cy.get('[role="alert"]').should('be.visible').and('contain.text', 'OTP Sent Successfully.');
    cy.wait(1000);
    cy.contains("OTP Verification").should("be.visible");
    cy.wait(2000);


  }

  LoginFrontTestPage_13(){

    cy.get('[value="ldapgrant"]').click();
   cy.wait(1000);
    cy.get(this.locators.usernameInput).type("AD1234");
    cy.wait(500);
    cy.get(this.locators.passwordInput).type("123@asAS");
    cy.wait(3000);
     cy.get(this.locators.signinButton).click();
    cy.wait(2000);  
     cy.get('[role="alert"]').should('be.visible').and('contain.text', 'OTP Sent Successfully.');
    cy.wait(1000);
     cy.get('.modal-body > .form-group > .form-control').type(560068);
    cy.wait(1000);
    cy.get('.btn-success').click();
    cy.wait(3000);   
    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'Please Enter Valid OTP');
    cy.wait(1000);


  }

  LoginFrontTestPage_14(){

     cy.get('[value="ldapgrant"]').click();
   cy.wait(1000);
    cy.get(this.locators.usernameInput).type("AD1234");
    cy.wait(500);
    cy.get(this.locators.passwordInput).type("123@asAS");
    cy.wait(3000);
     cy.get(this.locators.signinButton).click();
    cy.wait(2000);  
     cy.get('[role="alert"]').should('be.visible').and('contain.text', 'OTP Sent Successfully.');
    cy.wait(12000);
   cy.get(this.locators.ClickOn_ResendOTP_Btn).click();
   cy.wait(2000);
    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'OTP Resent Successfully.');
    cy.wait(1000);

  }

  LoginFrontTestPage_15(){

     cy.get('[value="ldapgrant"]').click();
   cy.wait(1000);
    cy.get(this.locators.usernameInput).type("AD1234");
    cy.wait(500);
    cy.get(this.locators.passwordInput).type("123@asAS");
    cy.wait(3000);
     cy.get(this.locators.signinButton).click();
    cy.wait(2000);  
     cy.get('[role="alert"]').should('be.visible').and('contain.text', 'OTP Sent Successfully.');
    cy.wait(2000);
     cy.get('.modal-body > .form-group > .form-control').type(560062);
    cy.wait(1000);
    cy.get('.btn-success').click();
    cy.wait(6000);  
    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'Welcome to BOB ENCollect');
    cy.wait(2000);

  }

  LoginFrontTestPage_16(){



  }

  LoginFrontTestPage_17(){



  }

  LoginFrontTestPage_18(){



  }

  LoginFrontTestPage_19(){



  }

  LoginFrontTestPage_20(){



  }

  LoginFrontTestPage_21(){



  }

  LoginFrontTestPage_22(){


  }

  LoginFrontTestPage_23(){



  }

  LoginFrontTestPage_24(){



  }





}
 
export default LoginPage;