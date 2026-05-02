import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showBallNum')
export class showBallNum extends Component {
    
    @property(Label)
    starNumLabel:Label = null;

    onLoad() {
        let starNumber = sys.localStorage.getItem("game028-starNum")
        this.starNumLabel.string = `${starNumber}`
    }
}

