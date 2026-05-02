import { _decorator, Button, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    skillPoint: Array<number> = [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]
    upgradePrice: Array<number> = [30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130]

    startGame() {
        director.loadScene('game')
    }

    buyGoldPage() {
        director.loadScene('buyGoldPage')
    }

    upgardeSkill1() {
        let skillIndex = sys.localStorage.getItem('game031-skill1Index')
        let goldNum = sys.localStorage.getItem("game031-goldNum")

        if (parseInt(skillIndex) === 10) {
            return
        }

        let upgradePrice = this.upgradePrice[skillIndex]
        if (goldNum >= upgradePrice) {
            sys.localStorage.setItem('game031-skill1Index', parseInt(skillIndex) + 1)
            sys.localStorage.setItem("game031-goldNum", parseInt(goldNum) - upgradePrice)
            director.loadScene('startPage', () => {
                this.buySuccess()
            })
        } else {
            this.buyFail()
        }
    }

    upgardeSkill2() {
        let skillIndex = sys.localStorage.getItem('game031-skill2Index')
        let goldNum = sys.localStorage.getItem("game031-goldNum")

        if (parseInt(skillIndex) === 10) {
            return
        }

        let upgradePrice = this.upgradePrice[skillIndex]
        if (goldNum >= upgradePrice) {
            sys.localStorage.setItem('game031-skill2Index', parseInt(skillIndex) + 1)
            sys.localStorage.setItem("game031-goldNum", parseInt(goldNum) - upgradePrice)
            director.loadScene('startPage', () => {
                this.buySuccess()
            })
        } else {
            this.buyFail()
        }
    }

    upgardeSkill3() {
        let skillIndex = sys.localStorage.getItem('game031-skill3Index')
        let goldNum = sys.localStorage.getItem("game031-goldNum")

        if (parseInt(skillIndex) === 10) {
            return
        }

        let upgradePrice = this.upgradePrice[skillIndex]
        if (goldNum >= upgradePrice) {
            sys.localStorage.setItem('game031-skill3Index', parseInt(skillIndex) + 1)
            sys.localStorage.setItem("game031-goldNum", parseInt(goldNum) - upgradePrice)
            director.loadScene('startPage', () => {
                this.buySuccess()
            })
        } else {
            this.buyFail()
        }
    }

    buySuccess() {
        let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccessPopup')
        buySuccessPopup.active = true;
        this.scheduleOnce(() => {
            buySuccessPopup.active = false;
        }, 1)
    }

    buyFail() {
        let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFailPopup')
        buyFailPopup.active = true;
        this.scheduleOnce(() => {
            buyFailPopup.active = false;
        }, 1)
    }
}

