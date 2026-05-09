public class Day01Queueable implements Queueable{

    public void execute(QueueableContext qc){
        List<Account> accToInsert  = new List<Account>(); 
        
        for(Integer i = 1; i<=5 ; i++){
            Account acc = new Account(Name = 'Default');
            accToInsert.add(acc);
        }
        
        insert accToInsert;
    }
    //Create a Queueable class that creates 5 Account records asynchronously.
    
    
}