import { _decorator, Button, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('unlockRoles')
export class unlockRoles extends Component {

    rolePrice: number[] = [0, 899, 1699, 2990, 4990]

    buyRole2() {
        this.unlockRole(2)
    }

    buyRole3() {
        this.unlockRole(3)
    }

    buyRole4() {
        this.unlockRole(4)
    }

    buyRole5() {
        this.unlockRole(5)
    }

    unlockRole(roleIndex: number) {
        let curScene = director.getScene()
        let diamondAssets = parseInt(sys.localStorage.getItem('mph003-diamondNum'))
        let roleList = sys.localStorage.getItem('mph003-roleList')

        if (diamondAssets >= this.rolePrice[roleIndex - 1]) {
            // 改变ui按钮布局
            let buyButton = curScene.getChildByPath(`Canvas/allRoles/role${roleIndex}/buyButton${roleIndex}`)
            let chooseButton = curScene.getChildByPath(`Canvas/allRoles/role${roleIndex}/chooseButton${roleIndex}`)
            let showAllDiaonds = curScene.getChildByPath('Canvas/showAllDiaonds/Label')

            buyButton.active = false;
            chooseButton.getComponent(Button).interactable = true;
            chooseButton.setPosition(chooseButton.position.x + 174, chooseButton.position.y)

            // 减去钻石
            let newDiamondNum = diamondAssets - this.rolePrice[roleIndex - 1]
            sys.localStorage.setItem('mph003-diamondNum', newDiamondNum)

            // 展示新的钻石数量
            let newDiamondAssets = sys.localStorage.getItem('mph003-diamondNum')
            showAllDiaonds.getComponent(Label).string = newDiamondAssets

            roleList = JSON.parse(roleList)
            roleList.push(roleIndex);
            sys.localStorage.setItem('mph003-roleList', JSON.stringify(roleList))

            let paySuccessPopup = director.getScene().getChildByPath('Canvas/buySuccess')
            if (paySuccessPopup) {
                paySuccessPopup.active = true;
                this.scheduleOnce(() => {
                    paySuccessPopup.active = false;
                }, 1)
            }

        } else {
            // 显示钻石不够的弹窗
            let payFailPopup = director.getScene().getChildByPath('Canvas/buyFail')
            if (payFailPopup) {
                payFailPopup.active = true;
                this.scheduleOnce(() => {
                    payFailPopup.active = false;
                }, 1)
            }
        }
    }
}


