import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    onLoad() {
        // sys.localStorage.clear()

        let ballNum = sys.localStorage.getItem("game037-ballNum")
        if (ballNum === null) {
            sys.localStorage.setItem("game037-ballNum", 0)
            ballNum = sys.localStorage.getItem("game037-ballNum")
        }

        let attackPoint = sys.localStorage.getItem("game037-attackPoint")
        if (attackPoint === null) {
            sys.localStorage.setItem("game037-attackPoint", 100)
            attackPoint = sys.localStorage.getItem("game037-attackPoint")
        }

        let speedPoint = sys.localStorage.getItem("game037-speedPoint")
        if (speedPoint === null) {
            sys.localStorage.setItem("game037-speedPoint", 100)
            speedPoint = sys.localStorage.getItem("game037-speedPoint")
        }
    }

    enterGame() {
        let isFirstPlay = sys.localStorage.getItem('game037-isFirstPlay')
        if (isFirstPlay === null) {
            sys.localStorage.setItem('game037-isFirstPlay', 0)
            director.loadScene('game')
        } else {
            director.loadScene('mainPage')
        }
    }

}

