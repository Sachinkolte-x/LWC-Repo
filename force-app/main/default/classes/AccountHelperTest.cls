@isTest
public class AccountHelperTest {

    @isTest
    public static void insertAcc(){
        Test.startTest();
        AccountHelper.createAccount('sachin');
        Test.stopTest();
        
        Account InsertedAcc = [SELECT Name, Industry FROM Account];
        system.assertequals('Technology', InsertedAcc.Industry);
    }
}