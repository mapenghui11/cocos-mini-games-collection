import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    replay() {
        director.loadScene('game3')
    }

    nextLevel() {
        director.loadScene('game4')
    }

    backToMenu() {
        director.loadScene('selectLevel2')
    }

}

