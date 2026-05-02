import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyRole')
export class buyRole extends Component {

    unlockRole: Array<number> = null;

    @property(Label)
    ballNumLabel: Label = null;

    onLoad() {
        let ballNum = sys.localStorage.getItem('game055-ballNum')
        this.ballNumLabel.string = ballNum
    }

    start() {
        this.unlockRole = sys.localStorage.getItem("game055-unlockRole")

        for (let i of this.unlockRole) {
            if (i > 1) {
                director.getScene().getChildByPath(`Canvas/allRole/role${i}/lock`).active = false
            }
        }

        let curRole = sys.localStorage.getItem('game055-curRole')
        if (curRole === null) {
            sys.localStorage.setItem("game055-curRole", 1)
            curRole = sys.localStorage.getItem('game055-curRole')
        }

        let allRole = director.getScene().getChildByPath('Canvas/allRole')
        allRole.getChildByPath(`role${curRole}/selected`).active = true
        allRole.getChildByPath(`role${curRole}/role${curRole}`).active = true
    }

    buyRole(index: number) {
        let ballNum = parseInt(sys.localStorage.getItem('game055-ballNum'))
        let price = index * 100
        if (ballNum >= price) {
            // 保存已解锁的角色索引
            let unlockRole = sys.localStorage.getItem("game055-unlockRole")
            unlockRole = JSON.parse(unlockRole)
            unlockRole.push(index)
            sys.localStorage.setItem("game055-unlockRole", JSON.stringify(unlockRole))
            // 减去钻石数量
            sys.localStorage.setItem("game055-ballNum", ballNum - price)
            // 解锁角色
            director.getScene().getChildByPath(`Canvas/allRole/role${index}/lock`).active = false

            director.loadScene('buyRole', () => {
                let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
                buySuccessPopup.active = true;
                this.scheduleOnce(() => {
                    buySuccessPopup.active = false;
                }, 1)
            })
        } else {
            let buyFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
            buyFailPopup.active = true;
            this.scheduleOnce(() => {
                buyFailPopup.active = false;
            }, 1)
        }
    }

    selectRole(index: number) {
        let allRole = director.getScene().getChildByPath('Canvas/allRole')
        for (let j = 1; j < 10; j++) {
            let role = allRole.getChildByPath(`role${j}/role${j}`)
            if (role.active === true) {
                role.active = false
                allRole.getChildByPath(`role${j}/selected`).active = false
                if (j > 1) {
                    allRole.getChildByPath(`role${j}/price`).active = false
                }
            }
        }

        let targetUi = this.unlockRole.indexOf(index) !== -1 ? 'selected' : 'price'

        allRole.getChildByPath(`role${index}/${targetUi}`).active = true
        allRole.getChildByPath(`role${index}/role${index}`).active = true

        if (this.unlockRole.indexOf(index) !== -1) {
            sys.localStorage.setItem('game055-curRole', index)
        }
    }

    buyBall() {
        director.loadScene('buyBall')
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

    selectRole1() {
        this.selectRole(1)
    }

    selectRole2() {
        this.selectRole(2)
    }

    selectRole3() {
        this.selectRole(3)
    }

    selectRole4() {
        this.selectRole(4)
    }

    selectRole5() {
        this.selectRole(5)
    }

    selectRole6() {
        this.selectRole(6)
    }

    selectRole7() {
        this.selectRole(7)
    }

    selectRole8() {
        this.selectRole(8)
    }

    selectRole9() {
        this.selectRole(9)
    }

    backButton() {
        director.loadScene('mainPage')
    }
}

