import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    skillPoint: Array<number> = [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]
    upgradePrice: Array<number> = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]

    upgardeSkill1() {
        this.upgardeSkill(1)
    }

    upgardeSkill2() {
        this.upgardeSkill(2)
    }

    upgardeSkill3() {
        this.upgardeSkill(3)
    }

    upgardeSkill(num: number) {
        let skillIndex = sys.localStorage.getItem(`game044-skill${num}Index`)
        let coinNum = sys.localStorage.getItem("game044-coinNum")

        if (parseInt(skillIndex) === 10) {
            return
        }

        let upgradePrice = this.upgradePrice[skillIndex]
        if (coinNum >= upgradePrice) {
            sys.localStorage.setItem(`game044-skill${num}Index`, parseInt(skillIndex) + 1)
            sys.localStorage.setItem("game044-coinNum", parseInt(coinNum) - upgradePrice)
            director.loadScene('market', () => {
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
    }ww

    buyFail() {
        let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFailPopup')
        buyFailPopup.active = true;
        this.scheduleOnce(() => {
            buyFailPopup.active = false;
        }, 1)
    }

    back() {
        director.loadScene('mainPage')
    }

    buyCoin() {
        director.loadScene('buyCoin')
    }

}

