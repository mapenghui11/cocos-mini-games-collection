import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    replay() {
        director.loadScene('game1')
    }

    nextLevel() {
        director.loadScene('game2')
    }

    backToMenu() {
        director.loadScene('selectLevel2')
    }

}

