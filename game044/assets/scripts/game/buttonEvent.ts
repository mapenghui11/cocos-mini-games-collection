import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {
    restartGame() {
        director.loadScene('game')
    }

    back() {
        director.loadScene('mainPage')
    }
}

