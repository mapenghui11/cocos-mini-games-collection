import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    curLevel: number = 1

    onLoad() {
        this.curLevel = sys.localStorage.getItem('game029-curLevel')
    }

    backToSelectLevel() {
        director.loadScene("selectLevel")
    }

    playAgain() {
        sys.localStorage.setItem("game029-curLevel", this.curLevel)
        director.loadScene(`game1`)
    }

    selectRole() {
        director.loadScene('selectRole')
    }
}


