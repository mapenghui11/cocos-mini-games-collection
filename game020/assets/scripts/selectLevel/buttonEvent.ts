import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    back() {
        director.loadScene('startGame')
    }

    enterShop() {
        director.loadScene('skillMarket')
    }

}

