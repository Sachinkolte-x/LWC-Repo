import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NavigationTypes extends NavigationMixin(LightningElement) {

    navToRecordPage() {

        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: '001g500000DD92pAAD',
                objectAPIName: 'Account',
                actionName: 'view'
            }
        });
    }
    navToWebPage() {

        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: 'https://login.salesforce.com/?locale=in'
            }
        });
    }

    navtoListView() {
        this[NavigationMixin.Navigate]({
            type: "standard__objectPage",
            attributes: {
                objectApiName: "Contact",
                actionName: "list",
            },
            state: {
                filterName: "AllContacts"
            },
        });
    }

}
