import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    reviveSuccess: Node = null;

    reviveFail: Node = null;

    curLevel: number = 0;

    start() {
        this.reviveSuccess = director.getScene().getChildByPath('Canvas/reviveSuccess')
        this.reviveFail = director.getScene().getChildByPath('Canvas/reviveFail')

        this.curLevel = parseInt(sys.localStorage.getItem('game058-curLevel'))
    }

    reviveButton() {
        let coinNum = sys.localStorage.getItem('game058-coinNum')
        if (coinNum >= 10) {
            this.reviveSuccess.active = true
            this.scheduleOnce(() => {
                this.reviveSuccess.active = false
            }, 1)
            director.emit('revive')

            sys.localStorage.setItem('game058-coinNum', parseInt(coinNum) - 10)

        } else {
            this.reviveFail.active = true
            this.scheduleOnce(() => {
                this.reviveFail.active = false
            }, 1)
        }
    }

    replay() {
        director.loadScene(`game${this.curLevel}`)
    }

    back() {
        director.loadScene('selectLevel')
    }

    nextLevel() {
        sys.localStorage.setItem("game058-curLevel", this.curLevel + 1)
        director.loadScene(`game${this.curLevel + 1}`)
    }
}

