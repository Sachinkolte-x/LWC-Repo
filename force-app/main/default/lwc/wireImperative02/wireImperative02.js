import { LightningElement } from 'lwc';
import createCon from '@salesforce/apex/CreateContact.createCon';


export default class WireImperative extends LightningElement {

    Lname;
    Lastname(event) {
        this.Lname = event.target.value;
    }

    async handleClick() {
        await createCon({
            Lname: this.Lname,
            accId: '001g500000DD92pAAD'
        })
            .then(() => { console.log('Created Record')})
            .catch(error => {
                console.log(JSON.stringify(error));
                console.log(error.body.pageErrors[0].message);
            });
    }
}