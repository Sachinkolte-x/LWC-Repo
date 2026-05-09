import { LightningElement, api, wire} from 'lwc';
import {getRecord, getFieldValue} from 'lightning/uiRecordApi'

import NAME_FIELD from '@salesforce/schema/Account.Name';
import AMOUNT_FIELD_c from '@salesforce/schema/Account.amount__c';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
export default class Wire03 extends LightningElement {

    @api recordId;
    Field = [NAME_FIELD, AMOUNT_FIELD_c, INDUSTRY_FIELD];

    @wire(getRecord, {recordId: '$recordId' , fields : '$Field'})
    account;

    get name(){
        return getFieldValue(this.account?.data, NAME_FIELD);
    }

    get amount(){
        return getFieldValue(this.account?.data, AMOUNT_FIELD_c);
    }

    get industry(){
        return getFieldValue(this.account?.data, INDUSTRY_FIELD);
    }
}