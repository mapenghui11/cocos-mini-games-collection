import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    ballNumLabel: Label = null;

    protected onLoad(): void {
        let ballNum = sys.localStorage.getItem('game037-ballNum')
        this.ballNumLabel.string = `${ballNum}`
    }

    back() {
        director.loadScene('mainPage')
    }
}


