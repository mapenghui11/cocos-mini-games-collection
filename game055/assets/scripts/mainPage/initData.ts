import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {

    @property(Label)
    ballNumLabel: Label = null;

    start() {

        let unlockRole = sys.localStorage.getItem('game055-unlockRole')
        if (unlockRole === null) {
            unlockRole = [1]
            sys.localStorage.setItem("game055-unlockRole", JSON.stringify(unlockRole))
        } 

        let ballNum = sys.localStorage.getItem('game055-ballNum')
        if (ballNum === null) {
            sys.localStorage.setItem('game055-ballNum', 0)
            ballNum = sys.localStorage.getItem('game055-ballNum')
        }

        this.ballNumLabel.string = ballNum

        let curRole = sys.localStorage.getItem('game055-curRole')
        if (curRole === null) {
            sys.localStorage.setItem('game055-curRole', 1)
        }

        let curLevel = sys.localStorage.getItem('game055-curLevel')
        if (curLevel === null) {
            sys.localStorage.setItem('game055-curLevel', 1)
        }

        let mode1BestScore = sys.localStorage.getItem('game055-mode1BestScore')
        if (mode1BestScore === null) {
            sys.localStorage.setItem('game055-mode1BestScore', 0)
        }

        for (let i = 0; i < 6; i++) {
            let bestScore = sys.localStorage.getItem(`game055-bestScore${i}`)
            if (bestScore === null) {
                sys.localStorage.setItem(`game055-bestScore${i}`, 0)
            }
        }

        for (let i = 1; i < 6; i++) {
            let schedule = sys.localStorage.getItem(`game055-schedule${i}`)
            if (schedule === null) {
                sys.localStorage.setItem(`game055-schedule${i}`, 0)
            }
        }
    }


    update(deltaTime: number) {
        
    }
}

