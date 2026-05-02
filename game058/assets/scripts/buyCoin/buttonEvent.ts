import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    goldCoinNumLabel: Label = null

    start() {
        let goldCoinNum = sys.localStorage.getItem('game058-coinNum')
        this.goldCoinNumLabel.string = `${goldCoinNum}`
    }

    backButton() {
        director.loadScene('mainPage')
    }
}

