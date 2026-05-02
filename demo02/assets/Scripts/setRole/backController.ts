import { _decorator, Component, director, loader, Node } from 'cc';
const { ccclass, property } = _decorator;
import axios from "axios";

@ccclass('backController')
export class backController extends Component {
    @property(Node)
    isEnterStore: Node;

    private paymentApiUrl: string = "https://your-server.com/payment";


    backToMain() {
        director.loadScene('main menu');
    }

    enterStore() {
        this.isEnterStore.active = true;
    }

    backToChangeRole() {
        this.isEnterStore.active = false;
    }

    // onPayButtonClicked() {
    //     loader.load('http://example.com/api/data', (err, data) => {
    //         if (err) {
    //             console.error('Error:', err);
    //             return;
    //         }
    //         console.log('Data:', data);
    //     });
    // }

}


