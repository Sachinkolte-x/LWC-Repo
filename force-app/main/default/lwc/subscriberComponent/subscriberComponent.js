import { LightningElement, wire } from 'lwc';
import { MessageContext, subscribe } from 'lightning/messageService';
import MSG_CHANNEL from '@salesforce/messageChannel/MessageChannelSample__c'

export default class SubscriberComponent extends LightningElement {

    fName = '';
    lName = '';

    @wire (MessageContext)
    messageContext;

    connectedCallback(){
        this.subscribeMethod();
    }

    subscribeMethod(){
        subscribe(this.messageContext, MSG_CHANNEL, 
            (payload) => 
            {   this.fName = payload.FirstName;
                this.lName = payload.LastName;
            }
        );
    }


}