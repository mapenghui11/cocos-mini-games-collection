import { _decorator, Component, director, Input, input, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    reviveSuccess: Node = null;

    reviveFail: Node = null;

    curLevel: Number = 0;

    start() {
        this.reviveSuccess = director.getScene().getChildByPath('Canvas/reviveSuccessPopup')
        this.reviveFail = director.getScene().getChildByPath('Canvas/reviveFailPopup')

        this.curLevel = parseInt(sys.localStorage.getItem('game055-curLevel'))
    }

    update(deltaTime: number) {

    }

    backButtton() {
        if (this.curLevel === 0) {
            director.loadScene('mainPage')
        } else {
            director.loadScene('selectLevel')
        }
    }

    replayButton() {
        director.loadScene('game')
    }

    reviveButton() {
        let ballNum = sys.localStorage.getItem('game055-ballNum')
        if (ballNum >= 10) {
            this.reviveSuccess.active = true
            this.scheduleOnce(() => {
                this.reviveSuccess.active = false
            }, 1)
            director.emit('revive')

            sys.localStorage.setItem('game055-ballNum', parseInt(ballNum) - 20)

        } else {
            this.reviveFail.active = true
            this.scheduleOnce(() => {
                this.reviveFail.active = false
            }, 1)
        }
    }

    nextLevel() {
        let curLevel = sys.localStorage.getItem('game055-curLevel')
        sys.localStorage.setItem('game055-curLevel', parseInt(curLevel) + 1)
        director.loadScene('game')
    }

}

