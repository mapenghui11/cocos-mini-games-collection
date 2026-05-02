import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showStarNum')
export class showStarNum extends Component {
    @property(Label)
    starNumLabel:Label = null;

    onLoad() {
        let starNumber = sys.localStorage.getItem("game029-starNum")
        this.starNumLabel.string = `${starNumber}`
    }
}


