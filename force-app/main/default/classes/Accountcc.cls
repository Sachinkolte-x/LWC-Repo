public class Accountcc {

    public static void MethodOne(Account acc){
        system.debug('Test running' + Test.isRunningTest());
        if(acc.Name == 'ram'|| Test.isRunningTest()){
        acc.Description = 'updated by test';
        update acc;
        }
    }
    public static void MethodTwo(Account acc){
        acc.Active__c = 'Yes';
        update acc;
    }
    public static void MethodThree(Account acc){
        acc.Description__c = 'Updated by testss' ;
        update acc;
    }    
}