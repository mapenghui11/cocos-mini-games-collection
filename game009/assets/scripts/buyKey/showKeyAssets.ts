import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showKeyAssets')
export class showKeyAssets extends Component {

    @property(Label)
    keyNumLabel: Label = null;

    onLoad() {
        let allkeyNum = sys.localStorage.getItem('mph004-keyNum')
        this.keyNumLabel.string = allkeyNum.toString()
    }
}


