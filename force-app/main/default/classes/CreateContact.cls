public class CreateContact {

    @AuraEnabled
    public static void createCon(String Lname, Id accId){
        Contact con = new Contact();
        con.LastName = Lname;
        con.AccountId = accId;
        
        Insert con;
    }
}