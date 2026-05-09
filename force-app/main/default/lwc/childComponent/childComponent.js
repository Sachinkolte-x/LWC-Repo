
import { LightningElement } from 'lwc';

export default class ChildComponent extends LightningElement {
    options = [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
        { label: 'Other', value: 'Other' }
    ];
    gender;
    handleRadioChange(event) {
        this.gender = event.detail.value;
    }

    fname = '';
    mname = '';
    lname = '';
    fullname = '';
    dob = '';
    email = '';
    age = '';
    handleChange(event) {
        const field = event.target.name;
        const value = event.target.value;

        this[field] = value;

        this.fullname = `${this.fname} ${this.mname} ${this.lname}`;
    }

    incident = '';
    incidentVal(event) {
        this.incident = event.target.value;
    }
    flag = false;
    incidentOther() {
        this.flag = !this.flag;
    }
    checkBox;
    onCheck(event) {
        this.checkBox = event.target.checked;
    }

    get isDisabled() {
        return !(this.fname && this.age && this.dob && this.gender && this.checkBox && this.incident);
    }
    handleClick() {
        const myinfo = new CustomEvent('myinfo', {
            detail: {
                fullname: this.fullname,
                dob: this.dob,
                email: this.email,
                age: this.age,
                gender: this.radioGroup,
                incident: this.incident,
                flag: true,
                display: false
            }
        });
        this.dispatchEvent(myinfo);
    }

    handleAddressChange(event) {
        const address = {
            address: event.detail.Address,
            street: event.detail.street,
            city: event.detail.city,
            state: event.detail.province,
            postalCode: event.detail.postalCode,
            country: event.detail.country
        };

        const myevent = new CustomEvent('addresschange', {
            detail: address
        });

        this.dispatchEvent(myevent);
    }

}