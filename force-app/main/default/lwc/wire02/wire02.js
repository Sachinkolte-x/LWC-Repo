import { LightningElement, track, wire } from 'lwc';

import getAccounts from '@salesforce/apex/AccountContactController.getAccounts';
import getContacts from '@salesforce/apex/AccountContactController.getContacts';

export default class Wire02 extends LightningElement {

    @track contacts;
    selectedAccountId;

    // Get Accounts
    @wire(getAccounts)
    accounts;

    // Get Contacts (Reactive)
    @wire(getContacts, { accountId: '$selectedAccountId'}) 
    wiredContacts({ data, error }) {
        if (data) {
            this.contacts = data;
        } else if (error) {
            console.error(error);
        }
    }

    // Handle click
    
    handleAccountClick(event) {
        this.selectedAccountId = event.target.dataset.id;
    }
}

