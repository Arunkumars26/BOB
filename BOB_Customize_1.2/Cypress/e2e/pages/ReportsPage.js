import { getLocators } from '../utils/locatorUtils';
import { getBaseUrl } from '../utils/configUtils';
 
class ReportsPage {
  constructor(locators) {
    this.locators = locators;
  }
 
  ReportsTestPage_111(){

    cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Supervisory Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.ClickOn_Sup_ProductFilter).click({force: true});
    cy.wait(2000);
     cy.get(this.locators.Select_Product_Group).select("All");
    cy.wait(2000);
     cy.get(this.locators.ClickOn_Sup_BucketFilter).click({force: true});
    cy.wait(2000);
     cy.get(this.locators.Select_BOM_Bucket).select("All");
    cy.wait(2000);
     cy.get(this.locators.ClickOn_Sup_GeographyFilter).click({force: true});
    cy.wait(2000);
     cy.get(this.locators.Select_Zone).select("All");
    cy.wait(2000);
     cy.get(this.locators.ClickOn_Generate_Btn).click({force: true});
    cy.wait(2000);

  }

  ReportsTestpage_117(){

 cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Gap Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_TrailGap_ProductGroup).select("All");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailGap_Product).select("All");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailGap_SubProduct).select("All");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailGap_Bucket).select("All");
    cy.wait(2000);
     cy.get(this.locators.ClickOn_TrailGap_GenerateBtn).click({force: true});
    cy.wait(2000);

  }

  ReportsTestpage_118(){

     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Gap Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_TrailGap_ProductGroup).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailGap_Product).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailGap_SubProduct).select("CC AGST WR BY COLLA MGR CC007").should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_119(){

     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Gap Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    
     cy.get(this.locators.Select_TrailGap_Bucket).select("All").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("1").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("2").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("3").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("4").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("5").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("6").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Bucket).select("7").should("be.visible");
    cy.wait(2000);

  }

  ReportsTestPage_120(){

      cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Gap Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.get(this.locators.Select_TrailGap_Zone).select("All");
    cy.wait(1000);
    cy.get(this.locators.Select_TrailGap_Region).select("AJMER REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_State).select("RAJASTHAN").should("be.visible");
    cy.wait(2000);

  }

  ReportsTestPage_121(){

     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Gap Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.get(this.locators.Select_TrailGap_Zone).select("JAIPUR ZONE");
    cy.wait(1000);
     cy.get(this.locators.Select_TrailGap_Region).select("JAIPUR REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Region).select("AJMER REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Region).select("ALWAR REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_Region).select("KOTA REGION").should("be.visible");
    cy.wait(2000);
  }

    ReportsTestPage_122(){

          cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Gap Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_TrailGap_Zone).select("PATNA ZONE");
    cy.wait(1000);
    cy.get(this.locators.Select_TrailGap_Region).select("GAYA REGION").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailGap_State).select("BIHAR").should("be.visible");
    cy.wait(2000);
    
     cy.get(this.locators.Select_TrailGap_City).select("ALIPUR").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_City).select("ARRAH").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_City).select("BUXAR").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailGap_City).select("DADAR").should("be.visible");
    cy.wait(2000);
    }

  ReportsTestPage_123(){}

  ReportsTestPage_124(){}

  ReportsTestPage_125(){}

  ReportsTestPage_131(){

     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Intensity Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_TrailIntensity_ProductGroup).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailIntensity_Product).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailIntensity_SubProduct).select("CC AGST WR BY COLLA MGR CC007").should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_132(){

    cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Intensity Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    
     cy.get(this.locators.Select_TrailIntensity_Bucket).select("All").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("1").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("2").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("3").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("4").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("5").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("6").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Bucket).select("7").should("be.visible");
    cy.wait(2000);
  }

    ReportsTestPage_133(){

         cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Intensity Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.get(this.locators.Select_TrailIntensity_Zone).select("JAIPUR ZONE");
    cy.wait(1000);
     cy.get(this.locators.Select_TrailIntensity_Region).select("JAIPUR REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Region).select("AJMER REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Region).select("ALWAR REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_Region).select("KOTA REGION").should("be.visible");
    cy.wait(2000);
    }

  ReportsTestPage_134(){

    cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Trail Intensity Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_TrailIntensity_Zone).select("PATNA ZONE");
    cy.wait(1000);
    cy.get(this.locators.Select_TrailIntensity_Region).select("GAYA REGION").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_TrailIntensity_State).select("BIHAR").should("be.visible");
    cy.wait(2000);
    
     cy.get(this.locators.Select_TrailIntensity_City).select("ALIPUR").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_City).select("ARRAH").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_City).select("BUXAR").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_TrailIntensity_City).select("DADAR").should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_185(){

     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_Performance_ProductGroup).select("All");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_Product).select("All");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_SubProduct).select("All");
    cy.wait(2000);
     cy.get(this.locators.ClickOn_Performance_GenerateBtn).click({force: true});
    cy.wait(2000);
  }

  ReportsTestPage_186(){

     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_Performance_ProductGroup).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_Product).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_SubProduct).select("CC AGST WR BY COLLA MGR CC007").should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_187(){

    
         cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("JAIPUR ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("PATNA ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("BHOPAL ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("NEW DELHI ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("BENGALURU ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("MUMBAI ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("ERNAKULAM ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("HOCORP").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("RAJKOT ZONE").should("be.visible");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("RAIPUR ZONE").scrollIntoView().should("be.visible");
    cy.wait(1000);

  }

  ReportsTestPage_188(){

    
         cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Zone).select("JAIPUR ZONE");
    cy.wait(1000);
     cy.get(this.locators.Select_Performance_Region).select("JAIPUR REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_Performance_Region).select("AJMER REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_Performance_Region).select("ALWAR REGION").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_Performance_Region).select("KOTA REGION").should("be.visible");
    cy.wait(2000);
  }

    ReportsTestPage_189(){

        cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_Performance_Zone).select("PATNA ZONE");
    cy.wait(1000);
    cy.get(this.locators.Select_Performance_Region).select("GAYA REGION").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_State).select("BIHAR").should("be.visible");
    cy.wait(2000);
    
     cy.get(this.locators.Select_Performance_City).select("ALIPUR").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_Performance_City).select("ARRAH").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_Performance_City).select("BUXAR").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.Select_Performance_City).select("DADAR").should("be.visible");
    cy.wait(2000);
    }

  ReportsTestPage_190(){

    
        cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Type_Performance_Branch).type("A");
    cy.wait(1000);
    cy.contains("ASRASI").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("BHAL").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("ANJANA").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("KHAREL").scrollIntoView().should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_191(){

        cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.ClickOn_Agency_Radio).click();
    cy.wait(3000);
      cy.get(this.locators.Type_Agency).type("A");
    cy.wait(1000);
    cy.contains("Testing Ageny").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("telecalling agency").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Field Agency").scrollIntoView().should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_192(){
     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.ClickOn_Agency_Radio).click();
    cy.wait(3000);
      cy.get(this.locators.Type_Agency).type("A");
    cy.wait(1000);
    cy.contains("Testing Ageny").scrollIntoView().should("be.visible").click();
    cy.wait(2000);
      cy.get(this.locators.Type_agent).type("A");
    cy.wait(3000);
    cy.contains("hemanthkumar").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("AUTOMATION").scrollIntoView().should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_193(){

    cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Type_Performance_StaffName).type("A");
    cy.wait(1000);
    cy.contains("admin").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("kkdeepak").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("adstaff").scrollIntoView().should("be.visible");
    cy.wait(2000);
    cy.contains("Anuj").scrollIntoView().should("be.visible");
    cy.wait(2000);
  }

  ReportsTestPage_194(){

    
     cy.get(this.locators.Clickon_Reports).scrollIntoView().click({force: true});
    cy.wait(2000);
    cy.contains("Performance Report").scrollIntoView().should("be.visible").click({force: true})
    cy.wait(4000);
    cy.get(this.locators.ClickOn_X_Mark).click();
    cy.wait(1000);
     cy.get(this.locators.Select_Performance_ProductGroup).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_Product).select("AGRI").should("be.visible");
    cy.wait(2000);
     cy.get(this.locators.Select_Performance_SubProduct).select("CC AGST WR BY COLLA MGR CC007").should("be.visible");
    cy.wait(2000);
    cy.get(this.locators.ClickOn_Performance_GenerateBtn).click();
    cy.wait(2000);
  }

  reportsTestPage_200(){}
supervisoryReport111(){
    cy.get(this.locators.clickOnReports).click();
    cy.wait(1000);
    cy.get(this.locators.clickOnSupervisoryReports).click();
    cy.wait(1000);
    cy.get(this.locators.productFilter).click();
    cy.wait(1000);
    cy.get(this.locators.selectProductGroup).select("All");
    cy.wait(1000);
    cy.get(this.locators.bucketFilter).click();
    cy.wait(1000);
    cy.get(this.locators.selectBucket).select("All");
    cy.wait(1000);
    cy.get(this.locators.geographyFilter).click();
    cy.wait(1000);
    cy.get(this.locators.selectZone).select("All");
    cy.wait(1000);
    cy.get(this.locators.generateReport).click();
    cy.wait(5000);


    
  }



}
 
export default ReportsPage;