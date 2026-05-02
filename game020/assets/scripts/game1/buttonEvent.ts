import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    curLevel: number = 1

    onLoad() {
        this.curLevel = sys.localStorage.getItem('game020-curLevel')
    }

    playAgain() {
        director.loadScene(`game${this.curLevel}`)
        sys.localStorage.setItem('game020-curLevel', this.curLevel)
    }

    backToMenu() {
        director.loadScene("selectLevel")
    }
}


