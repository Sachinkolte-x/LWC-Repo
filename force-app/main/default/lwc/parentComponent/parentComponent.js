import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {
    Display = true;
    flag = false;
    name = '';
    age = '';
    gender = '';
    email = '';
    dob = '';
    street = '';
    city = '';
    state = '';
    country = '';
    pincode = '';
    incident = '';



    handleMyinfo(event) {

        this.flag = event.detail.flag;
        this.Display = event.detail.display;
        this.name = event.detail.fullname;
        this.age = event.detail.age;
        this.gender = event.detail.gender;
        this.email = event.detail.email;
        this.dob = event.detail.dob;
        this.incident = event.detail.incident;
    }
    handleAddress(event) {
        this.street = event.detail.street;
        this.state = event.detail.state;
        this.country = event.detail.country;
        this.pincode = event.detail.postalCode;
        this.city = event.detail.city;
    }

    handleClick() {
        this.flag = false;
        alert("submitted successfully !");
    }
}