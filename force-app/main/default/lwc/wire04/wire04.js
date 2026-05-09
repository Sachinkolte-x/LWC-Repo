import { LightningElement, wire } from 'lwc';
import getAccount from '@salesforce/apex/AccountContactController.getAccount';

export default class Wire04 extends LightningElement {

    accName = '';
    inputChange(event) {
        this.accName = event.target.value;
    }
    @wire(getAccount, { name: '$accName' })
    account;

}