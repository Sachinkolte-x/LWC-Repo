import { LightningElement, api } from 'lwc';

export default class RecordEditFrom extends LightningElement {
    @api recordId;
    objectApiName = 'Account';

}