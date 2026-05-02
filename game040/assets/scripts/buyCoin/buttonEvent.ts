import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    coinNumLabel: Label = null;

    // onLoad() {
    //     let coinNum = sys.localStorage.getItem('game040-coinNum')
    //     this.coinNumLabel.string = `${coinNum}`
    // }

    back() {
        director.loadScene('selectLevel')
    }
}


