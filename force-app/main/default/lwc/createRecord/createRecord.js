import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
export default class CreateRecord extends LightningElement {

    objectApiName = 'Account';
    fields = [NAME_FIELD, 'Phone', INDUSTRY_FIELD];

    handleSuccess(event) {

        //this.showNotification('Submit', 'Record Created', 'success');
        this.dispatchEvent(new ShowToastEvent({ title: 'Submit', message: 'Record Created' + event.detail.id, variant: 'success' }));
    }

    /*showNotification(tle, msg, vari){
        const event = new ShowToastEvent({
            title : tle,
            message : msg,
            variant : vari
        });

        this.dispatchEvent(event);
        
    }*/
}