public class BatchApex implements Database.Batchable<sObject> {

    public Database.Querylocator start(Database.BatchableContext bc){
        
        return Database.getQuerylocator('SELECT Id FROM Account');
    }
    public void execute(Database.BatchableContext bc, List<Account> accList){
        
        List<Contact> conToInsert = new List<Contact>();
        for(Account acc : accList){
            Contact con = new Contact(AccountId = acc.Id);
            conToInsert.add(con);
        }
        
        Database.SaveResult[] dsr = Database.insert(conToInsert, false);
        
        for(Database.SaveResult sr : dsr){
            if(sr.isSuccess()){
               // system.debug('Inserted Contact: '+ sr.getId());
                system.debug(sr);
            }else{
                for(Database.Error er : sr.getErrors()){
                   // system.debug('Error: '+ er.getMessage());
                    system.debug(sr.getErrors());                 
                }
            }
          //  system.debug(dsr);
        }
    }
    public void finish(Database.BatchableContext bc){
        system.debug('Batch Finished');
    }
}