import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyRole')
export class buyRole extends Component {

    @property(Label)
    starNumLabel: Label = null;

    @property(Node)
    buyFailPopup: Node = null;

    @property(Node)
    buySuccessPopup: Node = null;

    onLoad() {
        let starNum = sys.localStorage.getItem("game045-starNum")
        this.starNumLabel.string = starNum
    }

    start() {
        let unlockRole = sys.localStorage.getItem("game045-unlockRole")

        for (let i of unlockRole) {
            if (i > 1) {
                let locked = director.getScene().getChildByPath(`Canvas/allRole/role${i}/lock`)
                locked.active = false
            }
        }
    }

    buyRole(index: number) {
        let unlockRole = sys.localStorage.getItem("game045-unlockRole")
        unlockRole = JSON.parse(unlockRole)
        if (!unlockRole.includes(index)) {
            let starNum = parseInt(sys.localStorage.getItem('game045-starNum'))
            let price = (index - 1) * 50
            if (starNum >= price) {
                // 保存已解锁的角色索引
                unlockRole.push(index)
                sys.localStorage.setItem("game045-unlockRole", JSON.stringify(unlockRole))
                sys.localStorage.setItem("game045-starNum", starNum - price)
                // 解锁角色
                let locked = director.getScene().getChildByPath(`Canvas/allRole/role${index}/lock`)
                locked.active = false

                director.loadScene('market', () => {
                    let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccessPopup')
                    buySuccessPopup.active = true;
                    this.scheduleOnce(() => {
                        buySuccessPopup.active = false;
                    }, 1)
                })
            } else {
                let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFailPopup')
                buyFailPopup.active = true;
                this.scheduleOnce(() => {
                    buyFailPopup.active = false;
                }, 1)
            }
        } else {
            sys.localStorage.setItem("game045-curRole", index)
            for (let i = 1; i < 10; i++) {
                if (i === index) {
                    director.getScene().getChildByPath(`Canvas/allRoleMask/role${i}`).active = true
                } else {
                    director.getScene().getChildByPath(`Canvas/allRoleMask/role${i}`).active = false
                }
            }
        }
    }

    backButton() {
        director.loadScene('mainPage')
    }

    buyStar() {
        director.loadScene('buyStar')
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

    buyRole5() {
        this.buyRole(5)
    }

    buyRole6() {
        this.buyRole(6)
    }

    buyRole7() {
        this.buyRole(7)
    }

    buyRole8() {
        this.buyRole(8)
    }

    buyRole9() {
        this.buyRole(9)
    }

    update(deltaTime: number) {

    }
}

