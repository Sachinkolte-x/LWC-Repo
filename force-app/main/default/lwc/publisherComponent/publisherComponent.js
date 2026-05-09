import { LightningElement, wire } from 'lwc';
import { MessageContext , publish} from 'lightning/messageService';
import MSG_CHANNEL from '@salesforce/messageChannel/MessageChannelSample__c'

export default class PublisherComponent extends LightningElement {

    fName = '';
    lName = '';

    @wire (MessageContext)
    messageContext;

    handleChange(event){
        this[event.target.name] = event.target.value;
    }

    handleClick(){
        //send data to subscriber
        const payload = { FirstName: this.fName, LastName : this.lName};
        publish(this.messageContext, MSG_CHANNEL, payload);
    }
}