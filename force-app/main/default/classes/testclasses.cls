@istest
public class testclasses {

    @testSetup
    public static void createAccount(){
        DummyRec.insertAccount('Jashwini', 'Yes', 'Hot');
        DummyRec.insertAccount('Anamika', 'No', 'Warm');
        DummyRec.insertAccount('urwashi', 'Yes', 'Cold');
    }
    @istest
    public static void runClass(){
        Account acc = [SELECT Id, Name FROM Account LIMIT 1];
        
        Test.startTest();
        Accountcc.MethodOne(acc);
        Test.stopTest();

       // Account accToUpdate = [SELECT Id, Description FROM Account WHERE Name = 'Sachin'];
      //  system.assert(accToUpdate.Description == 'updated test');
      //  system.assertEquals('updated test', accToUpdate.Description);
       // system.assertNotEquals('updated test', accToUpdate.Description);
    }
    @istest
    public static void runClass2(){
        Account acc = [SELECT Id FROM Account WHERE Active__c = 'No'];
        
        Test.startTest();
        Accountcc.MethodTwo(acc);
        Test.stopTest();
        
    }
    @istest
    public static void runClass3(){
        Account acc = [SELECT Id FROM Account WHERE Rating = 'Cold'];
        
        Test.startTest();
        Accountcc.MethodThree(acc);
        Test.stopTest();
        
    }    
}