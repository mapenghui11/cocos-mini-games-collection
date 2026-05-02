import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('assetManager')
export class assetManager extends Component {

    @property(Label)
    starNumLabel: Label = null;

    @property(Label)
    ballNumLabel: Label = null;

    start() {
        let starNum = sys.localStorage.getItem("game028-starNum")
        let ballNum = sys.localStorage.getItem("game028-ballNum")

        if (starNum === null) {
            sys.localStorage.setItem("game028-starNum", 0)
            starNum = sys.localStorage.getItem("game028-starNum")
        }
        if (ballNum === null) {
            sys.localStorage.setItem("game028-ballNum", 0)
            ballNum = sys.localStorage.getItem("game028-ballNum")
        }

        this.starNumLabel.string = starNum
        this.ballNumLabel.string = ballNum
    }

    update(deltaTime: number) {
        
    }
}

