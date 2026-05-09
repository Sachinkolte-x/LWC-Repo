import { LightningElement } from 'lwc';

export default class ParentComponent02 extends LightningElement {
    Name;
    handleClick() {
        const child = this.template.querySelector('c-child-component-0-2');
        child.showMessage();
        this.Name = child.name;
    }
    //LWC-Refs-------
    handleClick02() {
        this.refs.childCalled.showMethod();

    }
}