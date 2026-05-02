import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('unlockRole')
export class unlockRole extends Component {

    @property(Node)
    buySuccessPopup: Node = null;

    @property(Node)
    buyFailPopup: Node = null;

    unlockRole2() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(2)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole3() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(3)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole4() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(4)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole5() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(5)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole6() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(6)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole7() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(7)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole8() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(8)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    unlockRole9() {
        let starNum = sys.localStorage.getItem("game029-starNum")
        let unlockedRole = sys.localStorage.getItem("game029-unlockedRole")

        if (starNum >= 100) {
            let unlockedRoleArr = JSON.parse(unlockedRole)
            unlockedRoleArr.push(9)
            sys.localStorage.setItem("game029-starNum", parseInt(starNum) - 100)
            sys.localStorage.setItem("game029-unlockedRole", JSON.stringify(unlockedRoleArr))

            this.showBuySuccessPopup()
        } else {
            this.showBuyFailPopUp()
        }
    }

    showBuyFailPopUp() {
        this.buyFailPopup.active = true;
        this.scheduleOnce(() => {
            this.buyFailPopup.active = false;
        }, 1)
    }

    showBuySuccessPopup() {
        director.loadScene('selectRole', () => {
            let buySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccessPopup')
            buySuccessPopup.active = true;
            this.scheduleOnce(() => {
                buySuccessPopup.active = false;
            }, 1)
        })
    }
}

