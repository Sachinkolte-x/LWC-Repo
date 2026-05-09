import { LightningElement } from 'lwc';

export default class LifecycleParent extends LightningElement {

    constructor() {
        super();
        console.log('I am a Construtor From Parent');
    }

    connectedCallback() {
        console.log('I am a connectedCallback From Parent');
    }

    renderedCallback() {
        console.log('I am a renderedCalback From Parent');
    }

    disconnectedCallback() {
        console.log('I am a disconnectedCallback From Parent');
    }
    errorCallback(error, stack) {
        console.log('Error catch form child by parent');
        console.error(error.message);
        console.log(stack);
    }
}