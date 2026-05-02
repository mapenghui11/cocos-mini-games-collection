import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyRole')
export class buyRole extends Component {

    @property(Label)
    diamondNumLabel: Label = null;

    @property(Node)
    buyFailPopup: Node = null;

    @property(Node)
    buySuccessPopup: Node = null;

    onLoad() {
        let diamondNum = sys.localStorage.getItem("game041-diamondNum") 
        this.diamondNumLabel.string = diamondNum
    }

    start() {
        let unlockRole = sys.localStorage.getItem("game041-unlockRole")

        for (let i of unlockRole) {
            if (i > 1) {
                let role = director.getScene().getChildByPath(`Canvas/allRole/role${i}`)
                role.getComponent(Button).interactable = false
                let locked = role.getChildByName('locked')
                locked.active = false
            }
        }
    }

    buyRole(index: number) {
        let diamondNum = parseInt(sys.localStorage.getItem('game041-diamondNum'))
        if (diamondNum >= index * 100) {
            // 保存已解锁的角色索引
            let unlockRole = sys.localStorage.getItem("game041-unlockRole")
            console.log(unlockRole)
            unlockRole = JSON.parse(unlockRole)
            unlockRole.push(index)
            sys.localStorage.setItem("game041-unlockRole", JSON.stringify(unlockRole))
            // 减去钻石数量
            sys.localStorage.setItem("game041-diamondNum", diamondNum - index * 100)
            // 解锁角色
            let role = director.getScene().getChildByPath(`Canvas/allRole/role${index}`)
            role.getComponent(Button).interactable = false
            let locked = role.getChildByName('locked')
            locked.active = false

            director.loadScene('buyRole', () => {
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
    }

    buyRevive() {
        let diamondNum = parseInt(sys.localStorage.getItem('game041-diamondNum'))
        if (diamondNum >= 10) {
            // 增加复活次数
            let reviveNum = sys.localStorage.getItem("game041-reviveNum")
            sys.localStorage.setItem("game041-reviveNum", parseInt(reviveNum) + 1)
            // 减去钻石数量
            sys.localStorage.setItem("game041-diamondNum", diamondNum - 10)

            director.loadScene('buyRole', () => {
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
    }

    backButton() {
        director.loadScene('mainPage')
    }

    buyDiamond() {
        director.loadScene('buyDiamond')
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

