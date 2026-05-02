import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    ballNumLabel: Label = null;

    onLoad() {
        let ballNum = sys.localStorage.getItem("game037-ballNum")
        if (ballNum === null) {
            sys.localStorage.setItem("game037-ballNum", 0)
            ballNum = sys.localStorage.getItem("game037-ballNum")
        }
        this.ballNumLabel.string = `${ballNum}`  
    }

    changeAttack() {
        director.loadScene('IncreaseAttack')
    }

    changeDistance() {
        director.loadScene('IncreaseDistance')
    }

    buyBall() {
        director.loadScene('ballMarket')
    }

    backButton() {
        director.loadScene('startGame')
    }

    playButton() {
        director.loadScene('game')
    }
}

