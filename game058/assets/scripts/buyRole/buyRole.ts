import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buyRole')
export class buyRole extends Component {

    unlockRole: Array<number> = null;

    unlockButton: Node = null;

    curSelected: number = 1;

    // @property(Label)
    // coinNumLabel: Label = null;

    onLoad() {
        // let coinNum = sys.localStorage.getItem('game058-coinNum')
        // this.coinNumLabel.string = coinNum
    }

    start() {
        this.unlockRole = sys.localStorage.getItem("game058-unlockRole")

        for (let i of this.unlockRole) {
            if (i > 1) {
                director.getScene().getChildByPath(`Canvas/allRole/role${i}/lock`).active = false
            }
        }

        let curRole = sys.localStorage.getItem('game058-curRole')
        if (curRole === null) {
            sys.localStorage.setItem("game058-curRole", 1)
            curRole = sys.localStorage.getItem('game058-curRole')
        }

        let allRole = director.getScene().getChildByPath('Canvas/allRole')
        allRole.getChildByPath(`role${curRole}/selected`).active = true

        this.unlockButton = director.getScene().getChildByPath('Canvas/unlockButton')
        this.unlockButton.active = false
    } 

    buyRole() {
        let coinNum = parseInt(sys.localStorage.getItem('game058-coinNum'))
        let price = 100
        if (coinNum >= price) {

            for (let i = 1; i < 7; i++) {
                let selected = director.getScene().getChildByPath(`Canvas/allRole/role${i}/selected`)
                if (selected.active === true) {
                    this.curSelected = i
                }
            }
            
            // 保存已解锁的角色索引
            let unlockRole = sys.localStorage.getItem("game058-unlockRole")
            unlockRole = JSON.parse(unlockRole)
            unlockRole.push(this.curSelected)
            sys.localStorage.setItem("game058-unlockRole", JSON.stringify(unlockRole))
            // 减去金币数量
            sys.localStorage.setItem("game058-coinNum", coinNum - price)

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
        for (let j = 1; j < 7; j++) {
            allRole.getChildByPath(`role${j}/selected`).active = false
        }

        if (this.unlockRole.indexOf(index) !== -1) {
            sys.localStorage.setItem('game058-curRole', index)
            this.unlockButton.active = false    
        } else {
            this.unlockButton.active = true 
        }

        allRole.getChildByPath(`role${index}/selected`).active = true
    }

    buyBall() {
        director.loadScene('buyBall')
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

    backButton() {
        director.loadScene('mainPage')
    }
}

