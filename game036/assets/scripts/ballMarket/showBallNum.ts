import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showBallNum')
export class showBallNum extends Component {

    @property(Label)
    ballNum: Label = null;

    onLoad() {
       let ballNum = sys.localStorage.getItem('game036-ballNum')
       this.ballNum.string = `${ballNum}`
    }

}

