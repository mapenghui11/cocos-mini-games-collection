import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    market() {
        director.loadScene('market')
    }

    back() {
        director.loadScene('mainPage')
    }

    nextLevel() {
        director.loadScene('game')
    }

    restart() {
        director.loadScene('game')
    }

}

