import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enterGame')
export class enterGame extends Component {

    enterGame1() {
        director.loadScene('game1')
    }

    enterGame2() {
        director.loadScene('game2')
    }

    enterGame3() {
        director.loadScene('game3')
    }

    enterGame4() {
        director.loadScene('game4')
    }

    enterGame5() {
        director.loadScene('game5')
    }

}

