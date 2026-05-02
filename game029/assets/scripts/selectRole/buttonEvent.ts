import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    backButton() {
        director.loadScene('startPage')
    }

    starMarket() {
        director.loadScene('starMarket')
    }

}

