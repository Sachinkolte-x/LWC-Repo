public class AccountQuable implements Queueable {

    User usr;
    
    public AccountQuable(User u){
        usr = u;
    }
    public void execute(QueueableContext qc){
        insert usr;
    }
}