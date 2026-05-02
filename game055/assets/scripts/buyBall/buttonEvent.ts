import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    ballNumLabel: Label = null

    start() {
        let ballNum = sys.localStorage.getItem('game055-ballNum')
        this.ballNumLabel.string = `${ballNum}`
    }

    backButton() {
        director.loadScene('mainPage')
    }
}

