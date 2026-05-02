import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backButtonEvent')
export class backButtonEvent extends Component {

    backToMain() {
        director.loadScene("startPage")
    }

    starMarket() {
        director.loadScene("starMarket")
    }

}

