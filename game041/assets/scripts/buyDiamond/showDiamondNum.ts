import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showDiamondNum')
export class showDiamondNum extends Component {

    @property(Label)
    diamondNumLabel: Label = null;

    start() {
        let diamondNum = sys.localStorage.getItem('game041-diamondNum')
        this.diamondNumLabel.string = diamondNum
    }

    back() {
        director.loadScene('buyRole')
    }
}

