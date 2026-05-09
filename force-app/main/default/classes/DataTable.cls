public class DataTable {

    @AuraEnabled(Cacheable=true)
    public static List<Contact> getContacts(){
        return [SELECT Id, Name, Phone, Email FROM Contact WHERE AccountId = '001g5000004MqnJAAS'];
    }
}