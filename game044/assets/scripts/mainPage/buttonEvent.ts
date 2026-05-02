import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    startGame() {
        director.loadScene('introduce')
    }

    market() {
        director.loadScene('market')
    }

}

