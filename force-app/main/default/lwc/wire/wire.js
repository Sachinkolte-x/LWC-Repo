import { LightningElement, wire } from 'lwc';
import getAccount from '@salesforce/apex/AccountClass.getAccount';

export default class Wire extends LightningElement {

    Account;

    @wire(getAccount)
    wiredAccount({ data, error }) {

        if (data) {
            this.Account = data;
        }
        else if (error) {
            console.log('Error is  : - ' + error.body.message);
        }
    }
}