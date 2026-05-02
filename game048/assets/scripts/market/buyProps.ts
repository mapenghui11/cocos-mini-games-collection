import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyProps')
export class buyProps extends Component {

    @property(Label)
    coinNumLabel: Label = null;

    onLoad() {

        let unlockRole = sys.localStorage.getItem("game048-unlockRole")

        for (let i of unlockRole) {
            if (i > 1) {
                let locked = director.getScene().getChildByPath(`Canvas/roleModule/view/content/role${i}/lock`)
                locked.active = false
            }
        }

        let coinNum = sys.localStorage.getItem('game048-coinNum')
        this.coinNumLabel.string = `${coinNum}`
    }

    singleReviveButton() {
        this.buyProps(10)
    }

    permanentReviveButton() {
        this.buyProps(1000)
    }

    singleArchiveButton() {
        let coinNum = parseInt(sys.localStorage.getItem('game048-coinNum'))
        if (coinNum >= 10) {
            let archiveNum = sys.localStorage.getItem('game048-archiveNum')
            sys.localStorage.setItem('game048-archiveNum', parseInt(archiveNum) + 1)

            sys.localStorage.setItem('game048-coinNum', coinNum - 10)

            this.buySuccess()
        } else {
            this.buyFail()
        }
    }

    permanentArchiveButton() {
        let coinNum = parseInt(sys.localStorage.getItem('game048-coinNum'))
        if (coinNum >= 1000) {
            sys.localStorage.setItem('game048-isPermanentArchive', true)
            sys.localStorage.setItem('game048-coinNum', coinNum - 1000)
            this.buySuccess()
        } else {
            this.buyFail()
        }
    }

    buyRole1() {
        this.buyRole(1)
    }

    buyRole2() {
        this.buyRole(2)
    }

    buyRole3() {
        this.buyRole(3)
    }

    buyRole4() {
        this.buyRole(4)
    }

    buyRole(index: number) {
        let unlockRole = sys.localStorage.getItem("game048-unlockRole")
        unlockRole = JSON.parse(unlockRole)
        if (!unlockRole.includes(index)) {
            let price = 100
            let coinNum = parseInt(sys.localStorage.getItem('game048-coinNum'))
            if (coinNum >= price) {
                // 保存已解锁的角色索引
                unlockRole.push(index)
                sys.localStorage.setItem("game048-unlockRole", JSON.stringify(unlockRole))
                sys.localStorage.setItem("game048-coinNum", coinNum - price)
                // 解锁角色
                let locked = director.getScene().getChildByPath(`Canvas/roleModule/view/content/role${index}/lock`)
                locked.active = false

                this.buySuccess()
            } else {
                this.buyFail()
            }
        } else {
            sys.localStorage.setItem("game048-curRole", index)
            for (let i = 1; i < 5; i++) {
                let selected = director.getScene().getChildByPath(`Canvas/roleModule/view/content/selected${i}`)
                if (i === index) {
                    selected.active = true
                } else {
                    selected.active = false
                }
            }
        }
    }

    backButton() {
        director.loadScene('mainPage')
    }

    buyCoin() {
        director.loadScene('buyCoin')
    }

    buyProps(price: number) {
        let coinNum = parseInt(sys.localStorage.getItem('game048-coinNum'))
        if (coinNum >= price) {
            let reviveNum = sys.localStorage.getItem('game048-reviveNum')
            sys.localStorage.setItem('game048-reviveNum', parseInt(reviveNum) + price / 10)

            sys.localStorage.setItem('game048-coinNum', coinNum - price)

            this.buySuccess()
        } else {
            this.buyFail()
        }
    }

    buySuccess() {
        director.loadScene('market', () => {
            let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
            buySuccessPopup.active = true;
            this.scheduleOnce(() => {
                buySuccessPopup.active = false;
            }, 1)
        })
    }

    buyFail() {
        let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
        buyFailPopup.active = true;
        this.scheduleOnce(() => {
            buyFailPopup.active = false;
        }, 1)
    }
}

