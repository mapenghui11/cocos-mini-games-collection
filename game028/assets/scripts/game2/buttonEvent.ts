import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    replay() {
        director.loadScene('game2')
    }

    nextLevel() {
        director.loadScene('game3')
    }

    backToMenu() {
        director.loadScene('selectLevel2')
    }

}

