import { LightningElement, track, wire } from 'lwc';
import getContacts from '@salesforce/apex/DataTable.getContacts';
import { NavigationMixin } from 'lightning/navigation';
export default class DataTable extends NavigationMixin(LightningElement) {

    dataList = [];

    @track actions = [
        { label: "View", name: "view" },
        { label: "Edit", name: "edit" }
    ]
    @track columnsList = [
        { label: "Contact Name", fieldName: "Name" },
        { label: "Contact Phone no", fieldName: "Phone" },
        { label: "Contact Email", fieldName: "Email" },
        {
            type: 'action',
            typeAttributes: {
                rowActions: this.actions,
                menuAlignment: 'right'
            }
        }
    ]

    
    @wire(getContacts)
    wiredContact({ data, error }) {
        if (data) {
            this.dataList = data;
        }
        else if (error) {
            console.log(JSON.stringify(error));
        }
    }
    handleRowAction(event) {
        const row = event.detail.row;
        if (event.detail.action.name == 'view') {

            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: row.Id,
                    actionName: 'view'
                }
            });
        }
        if (event.detail.action.name == 'edit') {

            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: row.Id,
                    objectAPIName: 'Contact',
                    actionName: 'edit'
                }
            });
        }
    }
}

