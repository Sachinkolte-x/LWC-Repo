import { LightningElement } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';

export default class LifecycleHook extends LightningElement {

    name;
    flag=true;
    accounts = [];

    //Called when component is created
    constructor() {
        super();
        console.log('Constructor called');
    }

    handleClick(){
        this.flag = false;
    }
    handleChange(event){
        this.name = event.target.value;
    }
    //Called when component is inserted into DOM
    connectedCallback() {
        console.log('Connected Callback');

        // Call Apex
        getAccounts()
            .then(result => {
                this.accounts = result;
            })
            .catch(error => {
                console.error(error);
            });

    }

    //Called after rendering
    renderedCallback() {
        console.log('Rendered Callback');
    }

    //Called when component is removed
    disconnectedCallback() {
        console.log('Disconnected Callback');
    }
}